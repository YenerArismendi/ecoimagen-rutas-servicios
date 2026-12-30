import type {
  FlowCatalogContract,
  FlowDetailBlock,
  FlowNodeContract,
} from '../../contracts/flowchart.contract';

export interface GraphIndex {
  readonly nodeById: ReadonlyMap<string, FlowNodeContract>;
  readonly childrenByParent: ReadonlyMap<string, readonly FlowNodeContract[]>;
  readonly parentById: ReadonlyMap<string, string | null>;
  readonly orderedIds: readonly string[];
}

export function buildGraphIndex(catalog: FlowCatalogContract): GraphIndex {
  const nodeById = new Map<string, FlowNodeContract>();
  const childrenMap = new Map<string, FlowNodeContract[]>();
  const parentById = new Map<string, string | null>();

  for (const node of catalog.nodes) {
    nodeById.set(node.id, node);
    parentById.set(node.id, node.parentId);
    if (node.parentId) {
      const siblings = childrenMap.get(node.parentId);
      if (siblings) {
        siblings.push(node);
      } else {
        childrenMap.set(node.parentId, [node]);
      }
    }
  }

  const orderedIds: string[] = [];
  const visit = (id: string) => {
    orderedIds.push(id);
    const children = childrenMap.get(id) ?? [];
    for (const child of children) {
      visit(child.id);
    }
  };

  if (nodeById.has(catalog.rootId)) {
    visit(catalog.rootId);
  }

  return {
    nodeById,
    childrenByParent: childrenMap,
    parentById,
    orderedIds,
  };
}

export function getAncestorIds(index: GraphIndex, nodeId: string): string[] {
  const chain: string[] = [];
  let cursor: string | null | undefined = nodeId;
  const guard = new Set<string>();

  while (cursor && !guard.has(cursor)) {
    guard.add(cursor);
    chain.unshift(cursor);
    cursor = index.parentById.get(cursor);
  }

  return chain;
}

export function getBreadcrumbTrail(
  index: GraphIndex,
  nodeId: string,
): FlowNodeContract[] {
  return getAncestorIds(index, nodeId)
    .map((id) => index.nodeById.get(id))
    .filter((node): node is FlowNodeContract => Boolean(node));
}

export function getDescendantIds(index: GraphIndex, nodeId: string): string[] {
  const descendants: string[] = [];
  const stack = [...(index.childrenByParent.get(nodeId) ?? [])];

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) continue;
    descendants.push(current.id);
    const kids = index.childrenByParent.get(current.id);
    if (kids && kids.length > 0) {
      stack.push(...kids);
    }
  }

  return descendants;
}

export function getAllExpandableIds(index: GraphIndex): Set<string> {
  const expandable = new Set<string>();
  for (const [parentId, children] of index.childrenByParent.entries()) {
    if (children.length > 0) {
      expandable.add(parentId);
    }
  }
  return expandable;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function extractBlockSearchText(blocks: readonly FlowDetailBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.kind === 'emergency') {
      parts.push(block.title, block.description);
    } else if (block.kind === 'notice') {
      parts.push(block.text);
    } else if (block.kind === 'milestone') {
      parts.push(block.title, block.subtitle ?? '');
    } else if (block.kind === 'step') {
      parts.push(block.title, block.description ?? '', ...(block.bullets ?? []));
      for (const sg of block.serviceGroups ?? []) {
        parts.push(sg.title ?? '');
        for (const item of sg.items) {
          parts.push(item.name, item.cups, item.note ?? '');
        }
      }
    } else if (block.kind === 'decision') {
      parts.push(block.question);
      for (const o of block.outcomes) {
        parts.push(o.title, o.description);
      }
    } else if (block.kind === 'lifeCourses') {
      for (const st of block.stages) {
        parts.push(st.name, st.ageRange);
        for (const sg of st.groups) {
          for (const item of sg.items) {
            parts.push(item.name, item.cups);
          }
        }
      }
    } else if (block.kind === 'riskSemaphore') {
      parts.push(block.title);
      for (const lv of block.levels) {
        parts.push(lv.title, lv.subtitle, ...lv.criteria);
        for (const item of [
          ...lv.controls,
          ...(lv.followUpExams ?? []),
          ...(lv.extendedStudies ?? []),
          ...(lv.specialists ?? []),
        ]) {
          parts.push(item.name, item.cups);
        }
      }
    } else if (block.kind === 'accordionModules') {
      for (const mod of block.modules) {
        parts.push(mod.title, mod.subtitle, extractBlockSearchText(mod.blocks));
      }
    } else if (block.kind === 'urgentOutcome') {
      parts.push(block.title, ...block.paragraphs);
    }
  }
  return parts.join(' ');
}

export function searchCatalogNodes(
  catalog: FlowCatalogContract,
  rawQuery: string,
): FlowNodeContract[] {
  const query = normalizeText(rawQuery);
  if (!query) {
    return [...catalog.nodes];
  }

  return catalog.nodes.filter((node) => {
    const haystack = normalizeText(
      [
        node.code,
        node.badge,
        node.title,
        node.subtitle,
        node.summary,
        extractBlockSearchText(node.detailBlocks),
      ].join(' '),
    );
    return haystack.includes(query);
  });
}

import {
  Activity,
  AudioWaveform,
  Baby,
  Brain,
  Building2,
  ClipboardList,
  Compass,
  Droplets,
  FlaskConical,
  HeartPulse,
  Microscope,
  Ribbon,
  Route,
  ScanLine,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
  Wind,
  type LucideProps,
} from 'lucide-react';
import type { NodeIconId } from '../../contracts/flowchart.contract';

interface CategoryIconProps extends LucideProps {
  readonly icon: NodeIconId;
}

const ICON_MAP: Record<NodeIconId, React.ComponentType<LucideProps>> = {
  user: UserRound,
  activity: Activity,
  'heart-pulse': HeartPulse,
  baby: Baby,
  'shield-check': ShieldCheck,
  stethoscope: Stethoscope,
  scan: ScanLine,
  flask: FlaskConical,
  waveform: AudioWaveform,
  compass: Compass,
  route: Route,
  'clipboard-list': ClipboardList,
  sparkles: Sparkles,
  users: Users,
  brain: Brain,
  lungs: Wind,
  droplets: Droplets,
  ribbon: Ribbon,
  building: Building2,
  siren: Siren,
  microscope: Microscope,
};

export function CategoryIcon({ icon, ...props }: CategoryIconProps) {
  const IconComponent = ICON_MAP[icon] ?? Activity;
  return <IconComponent {...props} />;
}

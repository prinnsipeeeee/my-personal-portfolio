import {
  Home,
  User,
  Code2,
  Film,
  Share2,
  Briefcase,
  Award,
  FileText,
  Mail,
  Layers,
  Clock,
  GitBranch,
} from 'lucide-react'

const ICONS = {
  home: Home,
  user: User,
  code: Code2,
  video: Film,
  share: Share2,
  briefcase: Briefcase,
  award: Award,
  file: FileText,
  mail: Mail,
  layers: Layers,
  clock: Clock,
  'git-branch': GitBranch,
}

export default function NavIcon({ name, className = 'w-4 h-4' }) {
  const Icon = ICONS[name] || Home
  return <Icon className={className} aria-hidden="true" />
}

import {
  BarChart3,
  Building2,
  CalendarDays,
  Compass,
  Eye,
  FilePenLine,
  Map,
  MapPin,
  Navigation,
  Network,
  PencilLine,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react';
import type { SurveyingIcon } from '@/data/surveying';

export const SURVEYING_ICONS: Record<SurveyingIcon, LucideIcon> = {
  compass: Compass,
  'file-edit': FilePenLine,
  sitemap: Network,
  calendar: CalendarDays,
  'map-marker': MapPin,
  directions: Navigation,
  map: Map,
  sliders: SlidersHorizontal,
  eye: Eye,
  chart: BarChart3,
  pencil: PencilLine,
  building: Building2,
};

export interface StoryFrame {
  art: string;
  message: string;
  action: string;
}

export interface StoryCase {
  tab: string;
  name: string;
  summary: string;
  question: string;
  context: string;
  note: string;
  label: string;
  frames: StoryFrame[];
}

export interface ProjectStory {
  id: string;
  period?: string;
  summary: string;
  stack: string[];
  panorama?: string;
  panoramaCaption?: string;
  cases: StoryCase[];
}

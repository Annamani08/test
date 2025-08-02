
export interface Tool {
  name: string;
  description: string;
  link: string;
  architecture: string;
}

export interface ToolCategory {
  category: string;
  items: Tool[];
}

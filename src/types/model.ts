export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  tags: string[];
  owner: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  pipeline: string;
  stage: string;
  contact: string;
  owner: string;
}

export interface Task {
  id: string;
  type: string;
  title: string;
  due: string;
  assignee: string;
  linkedTo: string;
}

export interface StorageSchema {
  contacts: Contact[];
  deals: Deal[];
  tasks: Task[];
  lastSync: number;
}

export interface Message {
  type: string;
  view?: 'contacts' | 'deals' | 'tasks';
  data?: any[];
}

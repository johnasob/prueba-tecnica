/* Extructura que tendra cada tarea en el proyecto */
export interface Task {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

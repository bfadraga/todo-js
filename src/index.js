import './styles.css';

import {Todo, TodoList} from './classes'; // por defecto busca en index
import { craerTodoHtml } from './js/componentes';


export const todoList = new TodoList(); 

todoList.todos.forEach( todo => craerTodoHtml(todo));

console.log(todoList.todos);

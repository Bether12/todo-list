import styles from './index_styles.css'; 
import { Collection } from './model/collection.js';

function Gui(list_collection){
    const collection = list_collection;
    const container = document.querySelector('.container');
    const create_lists = function(){
        for(let i of collection.list){
            const list_card = document.createElement('div');
            list_card.className = 'list_card';

            const name = document.createElement('p');
            name.className = 'name';
            name.textContent=i.name;

            const todos = document.createElement('div');
            todos.className = 'todos';
            for(let j of i.todos){
                const todo = document.createElement('p');
                todo.className = 'todo';
                todo.textContent = `${j.title} ${j.description}`;
                todos.appendChild(todo);
            }
            list_card.appendChild(name);
            list_card.appendChild(todos);
            container.appendChild(list_card);
        } 
    };
    return {create_lists};
};
const addList = document.querySelector('#add_list');
const collection = new Collection();
const GUI = Gui(collection);

collection.addTodo("Default list", "do the dishes", "wash perfectly the dishes", "tomorrow", "high");
GUI.create_lists();

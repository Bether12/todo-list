import styles from './index_styles.css'; 
import { Collection } from './model/collection.js';
import { Gui } from './view/gui.js';

const collection = new Collection();
const GUI = Gui(collection);

collection.addTodo("Default list", "do the dishes", "wash perfectly the dishes", "tomorrow", "high");
collection.list[0].todos[0].addSubTask('Take out the kitchen trash');
GUI.refresh_lists();

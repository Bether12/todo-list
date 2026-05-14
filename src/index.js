import styles from './index_styles.css'; 
import { Collection } from './model/collection.js';
import { Gui } from './view/gui.js';

const collection = new Collection();
const GUI = Gui(collection);

GUI.refresh_lists();
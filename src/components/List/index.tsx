import styles from "./index.module.css";
import type { ListItemProps } from "../ListItem";
import ListItem from "../ListItem";

export interface ListProps {
  items: Item[];
  onItemClick: (item: Item) => void;
}

export type Item = ListItemProps["item"];

const List = ({ items, onItemClick }: ListProps) => {
  return (
    <ol className={styles.listContainer}>
      {items.map((itm) => (
        <ListItem item={itm} onClick={() => onItemClick(itm)} />
      ))}
    </ol>
  );
};

export default List;

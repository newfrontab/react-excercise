import styles from "./index.module.css";

export interface ListItemProps {
  item: {
    name: string;
    value: unknown;
  };
  onClick: () => void;
}

const ListItem = ({ item, onClick }: ListItemProps) => {
  return (
    <li className={styles.listItemContainer} onClick={onClick}>
      <div>{item.name}</div>
    </li>
  );
};

export default ListItem;

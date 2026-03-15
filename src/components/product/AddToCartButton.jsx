import Button from "../common/Button";

const AddToCartButton = ({ onAdd }) => {
  return <Button onClick={onAdd}>Add to Cart</Button>;
};

export default AddToCartButton;
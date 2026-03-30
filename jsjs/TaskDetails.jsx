import { useParams } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();

  return <h2>Task ID: {id}</h2>;
}
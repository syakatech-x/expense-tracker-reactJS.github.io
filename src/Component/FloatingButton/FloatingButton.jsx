import { useStateDispatchContext } from "../TransactionContext/TransactionContext.jsx";

export default function FloatingButton() {
    const dispatch = useStateDispatchContext();
    return (
        <button onClick={() => dispatch({ type: "OPEN_ADD_MODAL" })}>+</button>
    );
}

export default function FloatingButton({ dispatch }) {
    return (
        <button onClick={() => dispatch({ type: "OPEN_ADD_MODAL" })}>+</button>
    );
}

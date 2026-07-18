import { useStateDispatchContext } from "../TransactionContext/TransactionContext.jsx";
import "./FloatingButton.css";

export default function FloatingButton() {
    const dispatch = useStateDispatchContext();
    return (
        <div className="floatingButtonArea">
            <button 
              className="floatingButton"
              onClick={() => dispatch({ type: "OPEN_ADD_MODAL" })}>
                +
            </button>
        </div>
    );
}

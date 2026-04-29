import { useNavigate } from 'react-router-dom';
import './styles.css';
import { useSlidingMenu } from './SlidingMenu';

function GoToButton({ to, label, menuContent = null }) {
    const navigate = useNavigate();
    const sliding = useSlidingMenu();

    const handleClick = () => {
        if (menuContent) {
            sliding.openMenu(menuContent);
            return;
        }
        navigate(to);
    };

    return (
        <button className="go-to-button" onClick={handleClick}>
            {label}
        </button>
    );
}

export default GoToButton;
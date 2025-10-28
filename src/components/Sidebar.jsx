import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar ({ openSidebar, toggleSidebar }) {
    const navigate = useNavigate();
    const location = useLocation();

    const allItems = [
        { label: 'Home', path: '/'},
        { label: 'Sobre', path: '/Sobre'},
        { label: 'Contato', path: '/Contato'},
        { label: 'Config', path: '/Config'},
    ];

    return (
        <aside className={`sidebar ${openSidebar ? 'open' : ''}`}>
            <button onClick={toggleSidebar} class="text-black hover:bg-orange-500 hover:text-white rounded-lg w-56 p-3  hover:scale-110 transition-transform">Fechar</button>
            <ul>
            {allItems.map((item) => (
                    <li
                        className={`m-2 text-black hover:bg-orange-500 hover:text-white rounded-lg w-56 p-3 hover:scale-110 transition-transform ${
                            location.pathname === item.path ? 'active' : ''
                        }`}
                        key={item.path}
                        onClick={() => navigate(item.path)}
                    >
                        <span>{item.label}</span>
                    </li>
                ))}
            </ul>
        </aside>
    );

}

export default Sidebar
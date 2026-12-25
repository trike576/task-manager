import { useEffect, useRef, useState } from 'react';

function Header({ search, setSearch }) {
    const [searchOpen, setSearchOpen] = useState(false);
    const searchInputRef = useRef(null);

    useEffect(() => {
        if (searchOpen) {
            searchInputRef.current?.focus();
        }
    }, [searchOpen]);

    function toggleSearch() {
        if (searchOpen) {
            setSearch('');
        }

        setSearchOpen(prev => !prev);
    }

    return (
        <header className="header">
            <div>
                <h1>My Dashboard</h1>
                <p className="header-subtitle">
                    Manage your tasks and stay productive.
                </p>
            </div>

            <div className={`header-actions ${searchOpen ? 'search-active' : ''}`}>
                {searchOpen && (
                    <div className="search-box">
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                )}

                <button
                    type="button"
                    className="search-toggle"
                    onClick={toggleSearch}
                    aria-label={searchOpen ? 'Close search' : 'Open search'}
                    title={searchOpen ? 'Close search' : 'Search tasks'}
                >
                    {searchOpen ? '×' : '⌕'}
                </button>
            </div>
        </header>
    );
}

export default Header;
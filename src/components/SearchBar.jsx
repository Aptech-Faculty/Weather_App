import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import styles from '../css/weather.module.css';

const SearchBar = ({ search, setSearch, handleSearch }) => {
    const onSubmit = (e) => {
        e.preventDefault();
        handleSearch();
    };

    return (
        <Form onSubmit={onSubmit} className={styles.searchForm}>
            <InputGroup className={styles.searchGroup}>
                <Form.Control
                    placeholder="Search City..."
                    aria-label="Search City"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={styles.searchInput}
                />
                <button type="submit" className={styles.searchButton}>
                    <i className="fas fa-search"></i>
                </button>
            </InputGroup>
        </Form>
    );
};

export default SearchBar;

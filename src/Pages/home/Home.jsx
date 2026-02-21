import './home.css'
import Header from '../../Components/Header/Header'
import SearchBar from '../../Components/SearchBar/SearchBar'
import FilterSection from '../../Components/FilterSection/FilterSection'
import ShopList from '../../Components/ShopList/ShopList'

const Home = () => {
  return (
    <div className='home-page'>
        <Header />
        <div className="search-filter-container">
          <SearchBar />
          <FilterSection />
        </div>
        <ShopList />
    </div>
  )
}

export default Home

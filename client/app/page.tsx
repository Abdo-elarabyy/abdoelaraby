import HomeComponent from './components/Home';
import AboutComponent from './components/about';
import PortfolioComponent from './components/portfolio';
import ImagesClient from './components/ImagesClient';
export default function Home() {
  return (
    <>
      {' '}
      <HomeComponent />
      <ImagesClient />
      {/* <AboutComponent /> */}
      <PortfolioComponent />
    </>
  );
}

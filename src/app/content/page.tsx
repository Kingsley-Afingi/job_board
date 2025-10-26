import AboutPage from "../about/page";
import ContactPage from "../contact/page";
import HomePage from "../home/page";


type PageProps = {
  currentPage: string;
};

export default function PageContent({ currentPage }: PageProps) {
  switch (currentPage) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage
       />;
    case "contact":
      return <ContactPage/>;
    default:
      return <h2 className="text-red-600 text-center">❓ Page Not Found</h2>;
  }
}

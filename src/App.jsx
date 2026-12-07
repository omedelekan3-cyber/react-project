import "./App.css";
import Description from "./components/Description.jsx";
import Image from "./components/Image.jsx";
import Name from "./components/Name.jsx";
import Price from "./components/Price.jsx";

function App() {
    return (
        <main className="container product-page py-5">
            <header className="page-heading text-center mb-5">
                <p className="eyebrow mb-2">THE DAILY POUR</p>
                <h1 className="display-5 fw-semibold mb-0">Objects for slower mornings.</h1>
            </header>

            <article className="card product-card border-0 mx-auto overflow-hidden">
                <div className="row g-0">
                    <div className="col-md-6 product-visual">
                        <span className="product-badge badge rounded-pill">BESTSELLER</span>
                        <Image />
                    </div>
                    <div className="col-md-6 d-flex">
                        <div className="card-body product-details d-flex flex-column justify-content-center">
                            <p className="eyebrow mb-3">BREW beautifully</p>
                            <Name />
                            <div className="product-rating mb-3" aria-label="Rated 4.9 out of 5 stars">
                                <span aria-hidden="true">★★★★★</span>
                                <span className="rating-count">4.9 (128 reviews)</span>
                            </div>
                            <Description />
                            <div className="d-flex align-items-center gap-3 mt-2">
                                <Price />
                                <span className="tax-note">USD · free shipping</span>
                            </div>
                            <div className="product-perk mt-4">
                                <span className="perk-check" aria-hidden="true">✓</span>
                                Hand-finished ceramic · Dripper + cup
                            </div>
                            <p className="shipping-note mb-0 mt-3">
                                Thoughtfully made. Ready for your daily ritual.
                            </p>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}

export default App;

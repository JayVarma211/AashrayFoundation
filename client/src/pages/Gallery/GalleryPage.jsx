import CmsPage from "../../components/Sections/CmsPage";
import galleryData from '../../data/galleryData';
// import Gallery from '../../components/Gallery/Gallery';
import './GalleryPage.css';

function GalleryPageStatic() {
  return (

  
    <main className="gallery-page">
      <section className="gallery-hero">
        <div className="section-container">
          <h1>Gallery</h1>
        </div>
      </section>

      {/* PROJECT 1 */}
      <section className="gallery-content">
        <h2>Vidhyalaya</h2>

          <div className="img-grid four">
          <div><img src="/images/gallery/vidhyalay1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/vidhyalay2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/vidhyalay3.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/vidhyalay4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

      {/* PROJECT 2 */}
      <section className="gallery-content">
        <h2>Nari Tarang</h2>

          <div className="img-grid three">
            <div><img src="/images/gallery/nari1.jpg" alt="" loading="lazy" /></div>
            <div><img src="/images/gallery/nari2.jpg" alt="" loading="lazy" /></div>
            <div><img src="/images/gallery/nari3.jpg" alt="" loading="lazy" /></div>
          </div>
      </section>

      {/* PROJECT 3 */}
      <section className="gallery-content">
        <h2>Zero Hunger Drive</h2>

        <div className="img-grid four">
          <div><img src="/images/gallery/hunger1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/hunger2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/hunger3.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/hunger4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

      {/* PROJECT 4 */}
      <section className="gallery-content">
        <h2> Project Jal</h2>

        <div className="img-grid three">
          <div><img src="/images/gallery/jal1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/jal2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/jal3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

       {/* PROJECT 5 */}
       <section className="gallery-content">
        <h2>Ashray Ka Aashram</h2>

          <div className="img-grid four">
          <div><img src="/images/gallery/sahara1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/sahara2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/sahara3.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/sahara4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>



      {/* PROJECT 6 */}
      <section className="gallery-content">
        <h2>Sahara</h2>

        <div className="img-grid three">
          <div><img src="/images/gallery/img5.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/img4.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/img3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>


       {/* PROJECT 7 */}

       <section className="gallery-content">
        <h2>Ashray Ka Aashra</h2>

          <div className="img-grid four">
          <div><img src="/images/Ashray/img1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/Ashray/img2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/Ashray/img3.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/Ashray/img4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>


       {/* PROJECT 8 */}

           <section className="gallery-content">
        <h2>Pashu Premi</h2>

        <div className="img-grid three">
          <div><img src="/images/gallery/pashu1.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/pashu2.jpg" alt="" loading="lazy" /></div>
          <div><img src="/images/gallery/pashu3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>




    </main>
 



  );
}

export default function GalleryPage() {
  return <CmsPage route="/gallery" fallback={GalleryPageStatic} className="gallery-page" />;
}

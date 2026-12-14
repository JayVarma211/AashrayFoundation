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
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246455/ashray/gallery/vidhyalay1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246457/ashray/gallery/vidhyalay2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246458/ashray/gallery/vidhyalay3.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246459/ashray/gallery/vidhyalay4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

      {/* PROJECT 2 */}
      <section className="gallery-content">
        <h2>Nari Tarang</h2>

          <div className="img-grid three">
            <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246439/ashray/gallery/nari1.jpg" alt="" loading="lazy" /></div>
            <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246440/ashray/gallery/nari2.jpg" alt="" loading="lazy" /></div>
            <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246441/ashray/gallery/nari3.jpg" alt="" loading="lazy" /></div>
          </div>
      </section>

      {/* PROJECT 3 */}
      <section className="gallery-content">
        <h2>Zero Hunger Drive</h2>

        <div className="img-grid four">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246414/ashray/gallery/hunger1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246415/ashray/gallery/hunger2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246417/ashray/gallery/hunger3.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246419/ashray/gallery/hunger4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

      {/* PROJECT 4 */}
      <section className="gallery-content">
        <h2> Project Jal</h2>

        <div className="img-grid three">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246427/ashray/gallery/jal1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246428/ashray/gallery/jal2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246431/ashray/gallery/jal3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>

       {/* PROJECT 5 */}
       <section className="gallery-content">
        <h2>Ashray Ka Aashram</h2>

          <div className="img-grid four">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246449/ashray/gallery/sahara1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246450/ashray/gallery/sahara2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246451/ashray/gallery/sahara3.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246451/ashray/gallery/sahara4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>



      {/* PROJECT 6 */}
      <section className="gallery-content">
        <h2>Sahara</h2>

        <div className="img-grid three">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246426/ashray/gallery/img5.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246424/ashray/gallery/img4.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246421/ashray/gallery/img3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>


       {/* PROJECT 7 */}

       <section className="gallery-content">
        <h2>Ashray Ka Aashra</h2>

          <div className="img-grid four">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246333/ashray/Ashray/img1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246334/ashray/Ashray/img2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246335/ashray/Ashray/img3.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246337/ashray/Ashray/img4.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>


       {/* PROJECT 8 */}

           <section className="gallery-content">
        <h2>Pashu Premi</h2>

        <div className="img-grid three">
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246446/ashray/gallery/pashu1.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246447/ashray/gallery/pashu2.jpg" alt="" loading="lazy" /></div>
          <div><img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto,w_1600,c_limit/v1797246448/ashray/gallery/pashu3.jpg" alt="" loading="lazy" /></div>
        </div>
      </section>




    </main>
 



  );
}

export default function GalleryPage() {
  return <CmsPage route="/gallery" fallback={GalleryPageStatic} className="gallery-page" />;
}

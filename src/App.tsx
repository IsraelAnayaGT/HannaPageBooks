import "./App.css";
import BooksSection from "./components/BooksSection ";
import SocialFooter from "./components/SocialFooter";
import "./App.css"

function App() {
  const books = [
    {
      title: "Libro 1",
      image: "/1.jpg",
      url: "https://www.amazon.com.mx/gp/product/B0C9SHK1DN?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks",
    },
    {
      title: "Libro 2",
      image: "/2.png",
      url: "https://www.amazon.com.mx/Mi-demonio-Nicol%C3%A1s-Hermanos-malditos/dp/B0C9SK19SR/ref=pd_bxgy_thbs_d_sccl_1/130-9145237-3495761?pd_rd_w=f717v&content-id=amzn1.sym.fb8bda71-a53d-4976-bfa6-6cd2bf3e52a3&pf_rd_p=fb8bda71-a53d-4976-bfa6-6cd2bf3e52a3&pf_rd_r=RMV490RGVZFF48V5Q957&pd_rd_wg=1747I&pd_rd_r=9f2b7b0a-bdeb-4efe-9735-ab2886c0b6bd&pd_rd_i=B0C9SK19SR&psc=1",
    },
    {
      title: "Libro 3",
      image: "/3.png",
      url: "https://www.amazon.com.mx/gp/product/B0CLPFR5CH?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks",
    },
  ];

  const socialLinks = [
    {
      name: "TikTok",
      link: "https://www.tiktok.com/@blondmasked00",
      logo: "https://cdn-icons-png.flaticon.com/512/3670/3670313.png",
    },
    {
      name: "Facebook",
      link: "https://www.facebook.com/profile.php?id=61550845041380/",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    },
    {
      name: "Instagram",
      link: "https://www.instagram.com/maskedblond2/",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg",
    },
  ];
  return (
    <div className="bg-black h-svh w-full overflow-auto flex flex-col items-center ">
      {/* Titulo de bienvenida */}
      <div className="text-center mb-10 flex-grow">
        <h1 className="text-4xl font-extrabold welcome">¡Bienvenidos!</h1>
      </div>

      {/* Sección de libros */}
      <div className="flex-grow">
        <BooksSection title="Mis Libros" books={books} url={undefined} />
      </div>

      {/* Footer con redes sociales */}
      <div className="">
        <SocialFooter
          title="Sígueme en redes sociales"
          socialLinks={socialLinks}
        />
      </div>
    </div>
  );
}

export default App;

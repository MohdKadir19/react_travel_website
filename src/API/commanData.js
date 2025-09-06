import Img1 from "../assets/images/hero-slider-1.jpg";
import Img2 from "../assets/images/hero-slider-2.jpg";
import Img3 from "../assets/images/hero-slider-3.jpg";
import Img4 from "../assets/images/hero-slider-4.jpg";
import Img5 from "../assets/images/hero-slider-5.jpg";
import Icon1 from "../assets/images/home.png";
import Icon2 from "../assets/images/email-marketing.png";
import Icon3 from "../assets/images/restaurant.png";
import Icon4 from "../assets/images/support.png";
import GallryImg1 from '../assets/images/gallery-1.jpg'
import GallryImg2 from '../assets/images/gallery-2.jpg'
import GallryImg3 from '../assets/images/gallery-3.jpg'
import GallryImg4 from '../assets/images/gallery-4.jpg'
import GallryImg5 from '../assets/images/gallery-5.jpg'
import GallryImg6 from '../assets/images/gallery-6.jpg'
import teamImg1 from '../assets/images/person_1.jpg'
import teamImg2 from '../assets/images/person_2.jpg'
import teamImg3 from '../assets/images/person_3.jpg'
import teamImg4 from '../assets/images/person_4.jpg'

const sliderData = [Img1, Img2, Img3, Img4, Img5];
const servicesData = [
  {
    id: 1,
    title: "Beautiful Condo",
    details:
      "Even the all-powerful Pointing has no control about the blind texts.",
    icon: Icon1,
  },
  {
    id: 2,
    title: "Easy to Connect",
    details:
      "Even the all-powerful Pointing has no control about the blind texts.",
    icon: Icon2,
  },
  {
    id: 3,
    title: "Restaurants & Cafe",
    details:
      "Even the all-powerful Pointing has no control about the blind texts.",
    icon: Icon3,
  },
  {
    id: 4,
    title: "24/7 Support",
    details:
      "Even the all-powerful Pointing has no control about the blind texts",
    icon: Icon4,
  },
];
const destinationData = [
  {
    id: 1,
    title: "Pragser Wildsee",
    location: "Italy",
    img: Img1,
  },
  {
    id: 2,
    title: "Oia",
    location: "Greece",
    img: Img2,
  },
  {
    id: 3,
    title: "Perhentian Islands",
    location: "Malaysia",
    img: Img3,
  },
  {
    id: 4,
    title: "Rialto Bridge",
    location: "Italy",
    img: Img4,
  },
  {
    id: 5,
    title: "San Francisco, United States",
    location: "United States",
    img: Img5,
  },
  {
    id: 6,
    title: "Lake Thun",
    location: "Switzerland",
    img: Img2,
  },
];
const testimonialsData = [
  {
    id: 1,
    clientName: "Adam Aderson",
    content:
      "“There live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”",
    clientImg: teamImg1,
  },
  {
    id: 2,
    clientName: "Lukas Devlin",
    content:
      "“There live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”",
      clientImg: teamImg3,
  },
  {
    id: 3,
    clientName: "Kayla Bryant",
    content:
      "“There live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”",
      clientImg: teamImg2,
  },
];
const discountData = [
  {
    id: 1,
    location: "Italy",
    title: "Rialto Mountains",
    imgSrc: Img1,
    price: 29999,
  },
  {
    id: 2,
    location: "United States",
    title: "San Francisco",
    imgSrc: Img2,
    price: 39999,
  },
  {
    id: 3,
    location: "Malaysia",
    title: "Perhentian Islands",
    imgSrc: Img3,
    price: 19999,
  },
  {
    id: 4,
    location: "Switzerland",
    title: "Lake Thun",
    imgSrc: Img4,
    price: 49999,
  },
];
const contactInfoData = [
  {
    id: 1,
    contact: "43 Raymouth Rd. Baltemoer, London 3910",
    contactIcon: "AiOutlineHome",
  },
  {
    id: 2,
    contact: "+1 222 212 3819",
    contactIcon: "AiOutlinePhone",
  },
  {
    id: 3,
    contact: "mail@example.com",
    contactIcon: "AiOutlineMail",
  },
];
const galleryData = [
  {
    id: 1,
    src: GallryImg1,
    col: "col-md-6 col-12"
  },
  {
    id: 2,
    src: GallryImg2,
    col: "col-md-3 col-12"
  },
  {
    id: 3,
    src: GallryImg3,
    col: "col-md-3 col-12"
  },
  {
    id: 4,
    src: GallryImg4,
    col: "col-md-3 col-12"
  },
  {
    id: 5,
    src: GallryImg5,
    col: "col-md-3 col-12"
  },
  {
    id: 6,
    src: GallryImg6,
    col: "col-md-6 col-12"
  },
  {
    id: 7,
    src: GallryImg3,
    col: "col-md-3 col-12"
  },
  {
    id: 8,
    src: GallryImg1,
    col: "col-md-6 col-12"
  },
  {
    id: 9,
    src: GallryImg2,
    col: "col-md-3 col-12"
  },
];
const socialData = [
  {
    id: 1, 
    name: "Facebook",
    url: "https://facebook.com", 
    icon: "facebook",
  },
  { 
    id: 2, 
    name: "Twitter",
    url: "https://twitter.com", 
    icon: "twitter" 
  },
  { 
    id: 3, 
    name: "LinkedIn", 
    url: "https://linkedin.com", 
    icon: "linkedin"
 },
 { 
  id: 4, 
  name: "Youtube", 
  url: "https://www.youtube.com/", 
  icon: "youtube"
},
{ 
 id: 5, 
 name: "Instagram", 
 url: "https://www.instagram.com/", 
 icon: "instagram"
}

 
];
const teamData = [
  {
    id: 1, 
    image:teamImg1,
    name: "James Watson",
    designation: "Co-Founder & CEO", 

  },
  { 
    id: 2, 
    image:teamImg2,
    name: "Carl Anderson",
    designation: "Co-Founder & CEO", 
  },
  { 
    id: 3, 
    image:teamImg3,
    name: "Michelle Allison", 
    designation: "Co-Founder & CEO", 
 },
 { 
  id: 4, 
  image:teamImg4,
  name: "Drew Wood", 
  designation: "Co-Founder & CEO", 
}
];
const keyFeaturesData = [
  {
    id: 1, 
    title: "Excellence in Travel",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    icon: "paperplane",
  },
  {
    id: 2, 
    title: "Discover Best",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",  
    icon: "fatag",
  },
  {
    id: 3, 
    title: "A New Moments of Life",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    icon: "usertie",
  },
  {
    id: 4, 
    title: "Joy To Your Journey",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    icon: "futbol",
  },
]
const featuresData = [
  {
    id: 1, 
    title: "Excellence in Travel",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    image:Img1,
  },
  {
    id: 2, 
    title: "Discover Best",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",  
    image:Img2,
  },
  {
    id: 3, 
    title: "A New Moments of Life",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    image:Img3,
  },
  {
    id: 4, 
    title: "Joy To Your Journey",
    description: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.", 
    image:Img4,
  },
]

export {
  sliderData,
  servicesData,
  destinationData,
  discountData,
  testimonialsData,
  contactInfoData,
  galleryData,
  socialData,
  teamData,
  keyFeaturesData,
  featuresData
};

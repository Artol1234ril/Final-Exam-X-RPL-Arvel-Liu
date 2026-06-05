import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { GoArrowRight,GoArrowLeft} from "react-icons/go";

import 'swiper/css';
import '../Styling/swiper.css';

import avatar1 from "../assets/avatar1.png"
import avatar2 from "../assets/avatar2.png"
import avatar3 from "../assets/avatar3.png"
import avatar4 from "../assets/avatar4.png"
export default () => {
  return (
    <div className='swiper-container'>
      <h1 className='swiper-title'>What people say about Team</h1>
      
      <Swiper
        modules={[Navigation]}
        spaceBetween={50}
        slidesPerView={3.5}
        navigation={{
          prevEl: '.custom-prev',
          nextEl: '.custom-next',
        }}
      >
        <SwiperSlide>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convallis lacus blandit pretium sed non enim. Maecenas lacinia non orci at aliquam. Donec finibus, urna bibendum ultricies laoreet.</p>
            <div className="user-info">
            <img src={avatar1}className='avatar' alt="avatar1" />
              <div>
                <h4>Chealsea Morgan</h4>
                <span>CEO of Subway</span>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat volutpat. Curabitur fringilla in purus eget egestas. Etiam quis.</p>
            <div className="user-info">
            <img src={avatar2}className='avatar' alt="avatar2" />            
              <div>
                <h4>Nick Cave</h4>
                <span>CMO of Nokia</span>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>Aliquam pulvinar vestibulum blandit. Donec sed nisl libero. Fusce dignissim luctus sem eu dapibus. Pellentesque vulputate quam a quam volutpat, sed ullamcorper erat commodo.</p>
            <div className="user-info">
            <img src={avatar3}className='avatar' alt="avatar3" />
              <div>
                <h4>Lana Rosenfeld</h4>
                <span>Senior VP of Pinterest</span>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>Porta nisl dolor, molestie pellentesque elit molestie in. Morbi metus neque, elementum ullamcorper hendrerit eget, tincidunt et nisi. Sed magna nunc.</p>
            <div className="user-info">
            <img src={avatar4}className='avatar' alt="avatar4" />
              <div>
                <h4>Alex Jones</h4>
                <span>CTO of Tech</span>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

 
      <div className="navigation-wrapper">
        <button className="custom-prev"><GoArrowLeft/></button>
        <button className="custom-next"><GoArrowRight/></button>
      </div>
    </div>
  );
};
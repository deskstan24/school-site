import { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx >= -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  return (
    <div className="testimonials">
      <img src={back_icon} onClick={slideBackward} className="nav-btn back-btn" />
      <img src={next_icon} onClick={slideForward} className="nav-btn next-btn" />

      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Graham Joan</h3>
                  <span>New Hamshire, USA</span>
                </div>
              </div>
              <p>
                {" "}
                Choosing to pursue my degree at Educity was one of the best decisions I've
                ever made. The supportive community, state-of-the-art facilities, and
                commitment to academic excellence have truly exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="user image" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Orleans, UK</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Educity was one of the best decisions I've
                ever made. The supportive community, state-of-the-art facilities, and
                commitment to academic excellence have truly exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="user image" />
                <div>
                  <h3>Willis Hordor</h3>
                  <span>Winterfell, KN</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Educity was one of the best decisions I've
                ever made. The supportive community, state-of-the-art facilities, and
                commitment to academic excellence have truly exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="user image" />
                <div>
                  <h3>Mat Cauthon</h3>
                  <span>Two Rivers, USA</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Educity was one of the best decisions I've
                ever made. The supportive community, state-of-the-art facilities, and
                commitment to academic excellence have truly exceeded my expectations
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;

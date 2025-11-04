import {useRef,useEffect} from 'react';
import styled from 'styled-components';
import hoverEffect from 'hover-effect';
import Ronnie from '../../assets/images/homepage/profile.webp';
import Ronnie2 from '../../assets/images/homepage/profile2.jpeg';
import HeatMap from '../../assets/images/homepage/heightMap.webp';

const MainSectionStyles=styled.div`
     margin: 20vh 0;
  display: flex;
  justify-content: center;
  align-items: center;
  @media (hover: none) and (pointer: coarse), (max-width: 500px) {
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-bottom: 10vh;
  }
  .main-pic {
    width: 25vw;
    height: 30vw;
    margin-right: 5vw;
    text-align: center;
    overflow: hidden;
    @media (hover: none) and (pointer: coarse), (max-width: 500px) {
      width: 100%;
      width: 50vw;
      height: 55vw;
    }
  }
  .main-text {
    width: 45%;
    @media (hover: none) and (pointer: coarse), (max-width: 500px) {
      width: 95%;
    }
    p {
      margin: 3vw 0;
      mix-blend-mode: normal;
      @media (hover: none) and (pointer: coarse), (max-width: 500px) {
        margin: 5vw 0;
      }
      a {
        font-family: Grotesk;
        text-transform: none;
        mix-blend-mode: normal;
      }
    }
  }
`;

const MainSection=()=>{
    const profileRef=useRef(null);
    useEffect(()=>{
        new hoverEffect({
            parent:profileRef.current,
            intensity:1.4,
            image1:Ronnie2,
            image2:Ronnie,
            displacementImage:HeatMap,
        });
    });
    return (
        <MainSectionStyles data-scroll-section className="main">
      <div
        data-scroll
        data-scroll-speed="6"
        className="main-pic"
        ref={profileRef}
      ></div>
      <div className="main-text">
        <p>
          For whatever reason that brought you to my portfolio, welcome. I hope
          you enjoyed browsing this site as much as I enjoyed building it. First
          off, please allow me to introduce myself.
        </p>
        <p>
          I'm Pavanesh Guggilapu, a passionate Frontend Developer with a knack
          for crafting engaging user experiences. With a strong background in
          web development and a flair for writing, I bring a unique blend of
          technical expertise and communication skills to the table. have
          developed over 70 projects, ranging from small-scale websites to
          large-scale web applications.
        </p>
        <p>
          As a web developer, I have 1 year of experience.I possess expertise in
          HTML5, CSS3, JavaScript, and various modern frameworks such as
          React.js and NextJs. My proficiency in responsive design ensures that
          the applications I build are accessible and optimized for different
          devices and screen sizes.
        </p>
        <p>
          Beyond my coding skills, I am also a tech writer for two publications
          on
          <a
            href="https://felixfelicis555.medium.com/"
            target="_blank"
            rel="noreferrer"
          >
            {' '}
            Medium
          </a>{' '}
          where I writes about programming languages. I have linked my some
          articles below this section. So you can also read my articles.
        </p>
        <p>In my spare time, I loves to make paintings and listening songs.</p>
       
      </div>
    </MainSectionStyles>
    );
};

export {MainSection};
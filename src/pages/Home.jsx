import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DogsTab from '../components/DogsTab';
import CatsTab from '../components/CatsTab';
import '../App.css';
import '../Tabs.css';

export default function Home() {
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();
  useEffect(() => {
    const handleClick = (e) => {
      let targetNode = e.target;
      while (targetNode && targetNode.tagName !== 'A') {
        targetNode = targetNode.parentNode;
      }
      if (targetNode && targetNode.tagName === 'A') {
        const href = targetNode.getAttribute('href');
        if (href && !href.startsWith('javascript:')) {
          e.preventDefault();
          let target = href;
          if (href.startsWith('http') || href.startsWith('//')) {
            try {
              const url = new URL(href.startsWith('//') ? 'https:' + href : href);
              target = url.pathname + url.search;
            } catch (err) {
              target = '/';
            }
          }
          if (target !== '' && !target.startsWith('#')) {
            navigate(target);
          }
        }
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigate]);

  return (
    <div className="hpc-container">
      <div className="tab-bar-container">
        <button className={`tab-pill ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>🐾 All</button>
        <button className={`tab-pill ${activeTab === 'dogs' ? 'active' : ''}`} onClick={() => setActiveTab('dogs')}>🐶 Dogs</button>
        <button className={`tab-pill ${activeTab === 'cats' ? 'active' : ''}`} onClick={() => setActiveTab('cats')}>🐱 Cats</button>
      </div>
      
      {activeTab === 'dogs' && <DogsTab />}
      {activeTab === 'cats' && <CatsTab />}
      
      <div style={{ display: activeTab === 'all' ? 'block' : 'none' }} dangerouslySetInnerHTML={{ __html: `<main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
      <div id="shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj" class="shopify-section">
<style>

  
    #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
  --slide-widths :  100%;
      --grid-desktop-horizontal-spacing : 0px;
        padding-bottom: 0px;
    }
  .hw_outer_slider #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
     padding-bottom: 36px;
    }

   #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-slide{
  width:calc(var(--slide-widths) - var(--grid-desktop-horizontal-spacing) * (1 - 1) / 1) ;
     margin-right: var(--grid-desktop-horizontal-spacing);
   }


    .dekstop_block{
    display:flex;
  }
  .mobile_block{
    display:none;
  }
    #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj   .swiper-pagination-bullet{
      background-color: #000;
    }
  #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj  .hw_flex_outer .swiper-pagination-bullet-active
  {
        background-color: #fff !important;
  }
.swiper-pagination-bullet {
    width: 28px;
    height: 2px;
  border-radius:0;
}
  .swiper-horizontal>.swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal {
    bottom: 40px;
    left: 0;
    width: 100%;
}
    @media (max-width:1024px){

      
     .hw_outer_slider  #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
          padding-bottom: 30px;
    }
      .hw_outer_slider #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
     padding-bottom: 30px;
    }
        #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
  --slide-widths :  100%;
      --grid-desktop-horizontal-spacing : 0px;
    }
         #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-slide{
  width:calc(40% - 6.67px) ;
     margin-right: var(--grid-desktop-horizontal-spacing);
   }
    }

    @media (max-width:767px){
      .dekstop_block{
    display:none;
  }
  .mobile_block{
    display:flex;
  }
       #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
  --slide-widths :  100%;
      --grid-desktop-horizontal-spacing : 0px;
    }
      .hw_outer_slider #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj {
     padding-bottom: 20px;
    }
        
      #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj{
  --slide-widths :  100%;
      --grid-desktop-horizontal-spacing : 0px;
    }
       
      #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-slide{
  width:calc(var(--slide-widths) - var(--grid-desktop-horizontal-spacing)) ;
     margin-right: var(--grid-desktop-horizontal-spacing);
   }
         

      

    }
</style>

                  
<div class="hw_outer_slider topsliderSection WHP_Section1 HomeGASection2" data-sequence="1">
  <div class="hw_head">
    
    
  </div>

  <div class="
      card_style5 hw_flex_outer 
      mob_hw_slide
    ">
    <div class="
        hw_full_container
         hw_full_mob
      ">
      <div class="swiper " id="shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj">
        <div class="swiper-wrapper">
          <!-- falsh Sale -->
          
            


          
  
          <!-- ends -->
      
          
            <div class="swiper-slide"><a href="/collections/pay-day-sale">
                

                   
                    <picture>
                      <source srcset="//headsupfortails.com/cdn/shop/files/Pay_day_final_web_5e282638-94ae-4302-a87d-24c8921f5c98.webp?v=1782548223" media="(min-width: 767px)">
                      <img src="//headsupfortails.com/cdn/shop/files/Pay_day_final_mob_88492fd1-25ee-46ad-b23b-2c6b36e24b73.webp?v=1782548225" alt="HPC Pay Day">
                    </picture>
                  
                
                
              </a>
            </div>
          
            <div class="swiper-slide"><a href="/pages/birthday-club">
                

                   
                    <picture class="hpclazy">
                      <source data-srcset="//headsupfortails.com/cdn/shop/files/Birthday_Club_Mob.webp?v=1782195318" media="(max-width: 766px)">
                      <source data-srcset="//headsupfortails.com/cdn/shop/files/Birthday_Club_web.webp?v=1782195313" media="(min-width: 767px)">
                      <img data-srcset="//headsupfortails.com/cdn/shop/files/Birthday_Club_Mob.webp?v=1782195318" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/placeholdr-f2a2-4d5b-afdb-3c4ab791c6db.png?v=1756189693" alt="HPC Birthday Club">
                    </picture>
                 
                
                
              </a>
            </div>
          
            <div class="swiper-slide"><a href="/collections/dog-toys">
                

                   
                    <picture class="hpclazy">
                      <source data-srcset="//headsupfortails.com/cdn/shop/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp?v=1782195435" media="(max-width: 766px)">
                      <source data-srcset="//headsupfortails.com/cdn/shop/files/Toys_web_1ccca8dd-5ee4-49d0-8ae9-1119c865e0b2.webp?v=1782195438" media="(min-width: 767px)">
                      <img data-srcset="//headsupfortails.com/cdn/shop/files/Toys_mob_6965c8e0-1a0f-4ca5-8ebb-5f3ba94da082.webp?v=1782195435" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/placeholdr-f2a2-4d5b-afdb-3c4ab791c6db.png?v=1756189693" alt="Dog Toys">
                    </picture>
                 
                
                
              </a>
            </div>
          
        </div>
      </div>
    </div>

    <div class="hw_swiper_pagin">
      <div class="slide_bullets">
        <div class="hw_no_progress">
          <div class="swiper-pagination" style="z-index:1;"></div>
        </div>
        <div class="hw_swiper_arrow hw_show_arrow">
          <div class="swiper-button-next"></div>
          <div class="swiper-button-prev"></div>
        </div>
      </div>
    </div>
  </div>
</div>
<script>
     

      /*if (\$(window).width() > 767) {
      if(\$("#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper .swiper-slide").length == 1) {
      \$('#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .hw_swiper_pagin').hide();
  }
      }*/

document.addEventListener('DOMContentLoaded', function () {
          
          
 var swiper = new Swiper("#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj", {
         slidesPerView: 1,
          spaceBetween: 0,
   loop: true,
   autoplay: {
        delay: 5000,
      },
        pagination: {
          el: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination',
           //type: "progressbar",
          type: 'bullets',
        },
         navigation: {
          nextEl: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-button-next',
          prevEl: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-button-prev',
        },
        breakpoints: {
            320: {
             pagination: {
          el: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination',
          type: 'bullets',
                clickable: true,
        },
        },
        640: {
           pagination: {
          el: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination',
         type: 'bullets',
              clickable: true,
        },
           },
           768: {
         pagination: {
          el: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination',
         //type: 'progressbar',
           type: 'bullets',
        },
              },
        1024: {
        pagination: {
          el: '#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination',
         //type: 'progressbar',
          type: 'bullets',
        },
        },
      },
      });

            
    });
</script>


<style> #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .hw_outer_slider a {border-radius: 0px;} #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper {padding-bottom: 0px !important;} #shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination-bullets.swiper-pagination-horizontal {bottom: 30px !important;} @media (max-width: 767px) {#shopify-section-template--18887457767486__hw_dgrid_mslider_M7qxTj .swiper-pagination-bullets.swiper-pagination-horizontal {bottom: 6px !important; }} </style></div><div id="shopify-section-template--18887457767486__home_nav_grid_UE3PeB" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB cg-mobile-carousel-heading" data-sequence="2">

<div class="custom-grid-wrapper">
  

  <div class="cg-grid cg-mobile-carousel" style="
      --cg-columns-d: 8;
      --cg-columns-m: 2;
      --cg-gap-d: 48px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 3.9;
    ">

    

      
      
      <a class="cg-card" href="/collections/bone-broth" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/04_Bone_Broth_mob_600x.png?v=1781287428">
              <img src="//headsupfortails.com/cdn/shop/files/04_Bone_broth_web_800x.png?v=1781287425" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/ice-mix-treat" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/03_Ice_Cream_mob_600x.png?v=1781287447">
              <img src="//headsupfortails.com/cdn/shop/files/03_Ice_Cream_web_800x.png?v=1781287452" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/dog-grooming" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/02_Grooming_mob_600x.png?v=1781287481">
              <img src="//headsupfortails.com/cdn/shop/files/02_Grooming_web_800x.png?v=1781287479" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/dog-bowls-feeders-food-mats" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/05_Dog_Bowls_mob_600x.png?v=1781287500">
              <img src="//headsupfortails.com/cdn/shop/files/05_Dog_Bowls_web_800x.png?v=1781287504" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/dog-raincoats" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/10_Monsoon_Wear_mob_600x.png?v=1781287526">
              <img src="//headsupfortails.com/cdn/shop/files/10_Monsoon_Wear_web_800x.png?v=1781287523" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/cat-litter" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/09_Cat_Litter_mob_600x.png?v=1781287573">
              <img src="//headsupfortails.com/cdn/shop/files/09_Cat_Litter_web_800x.png?v=1781287577" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/cat-bowls-diners" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/06_Cat_Bowls_mob_4f4df2bc-8c66-4a41-a68e-4ebf09d63665_600x.png?v=1781287713">
              <img src="//headsupfortails.com/cdn/shop/files/06_Cat_Bowls_web_b4bf54f8-e224-473d-af45-f732df437d4f_800x.png?v=1781287710" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/nutrimeow" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/08_Nutrimeow_mob_600x.png?v=1781287661">
              <img src="//headsupfortails.com/cdn/shop/files/08_Nutrimeow_web_800x.png?v=1781287665" alt="">
            </picture>
          

        </div>

        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB{
    --pad-top: 0px;
    --pad-lr: 0px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-img-wrap:hover img {
  transform: none !important;
}

.custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_UE3PeB .cg-title {
        font-size: 16px;
    }

}

</style>



<style> #shopify-section-template--18887457767486__home_nav_grid_UE3PeB .custom-grid-section {margin-top: -100px; position: relative; z-index: 2;} @media (max-width: 1180px) {#shopify-section-template--18887457767486__home_nav_grid_UE3PeB .custom-grid-section {margin-top: -60px; }} </style></div><div id="shopify-section-template--18887457767486__home_nav_grid_6LTH9T" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T " data-sequence="3">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">Deals for Every Pet</h3>
    
    
      <p class="cg-subheading">Up to 30% off</p>
    
  </div>
  

  <div class="cg-grid " style="
      --cg-columns-d: 4;
      --cg-columns-m: 2;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 4.5;
    ">

    

      
      
      <a class="cg-card" href="/collections/dog-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Dog_Food_mob_3a2ff0fd-3bc7-4c16-9770-fa41fa2da2a8_600x.png?v=1782548451">
              <img src="//headsupfortails.com/cdn/shop/files/Dog_Food_web_7aace93a-bd9c-4bee-abec-c78c7ad1ecb9_800x.webp?v=1782548447" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/cat-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Cat_Food_mob_bc54cd31-3ef1-436a-927b-155b69ff7623_600x.png?v=1782548492">
              <img src="//headsupfortails.com/cdn/shop/files/Cat_Food_web_0bebee3b-21a7-472c-8e24-9ac87bdad89e_800x.webp?v=1782548488" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/dog-treats-biscuits" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Dog_Treats_mob_7a28c5f9-db5c-4aab-b59f-d765a68bb01d_600x.png?v=1782548475">
              <img src="//headsupfortails.com/cdn/shop/files/Dog_Treats_web_bb30958b-a4b1-4140-b1de-9f324ee11c1e_800x.webp?v=1782548470" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/cat-treats" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Cat_Treats_mob_95aff5f2-c1e1-4904-9d75-cfaa3268fa84_600x.png?v=1782548507">
              <img src="//headsupfortails.com/cdn/shop/files/Cat_Treats_web_56fc7244-0091-4b41-a959-afd7c039b9c3_800x.webp?v=1782548502" alt="">
            </picture>
          

        </div>

        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T{
    --pad-top: 0px;
    --pad-lr: 20px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6LTH9T .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__home_nav_grid_6BE639" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_6BE639 " data-sequence="4">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">Trending Now</h3>
    
    
      <p class="cg-subheading">Great Deals On Their Favourites</p>
    
  </div>
  

  <div class="cg-grid " style="
      --cg-columns-d: 3;
      --cg-columns-m: 3;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 4.5;
    ">

    

      
      
      <a class="cg-card" href="/collections/new-arrivals" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/New_Arrivals_mob_e2bc8db4-8e20-4927-8920-3c4621bc47b1_600x.png?v=1779949571">
              <img src="//headsupfortails.com/cdn/shop/files/New_Arrivals_web_3629b2c1-5f25-4183-a577-54d2bb2a6565_800x.webp?v=1779949568" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/hpc-outlet" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Offer_Zone_mob_f1a1329f-dbcc-4b86-a0c4-e62d443e6cf8_600x.png?v=1779949582">
              <img src="//headsupfortails.com/cdn/shop/files/Offer_Zone_web_cb62a0b3-de49-41a2-b215-8f44f55641a5_800x.webp?v=1779949585" alt="">
            </picture>
          

        </div>

        
      </a>
    

      
      
      <a class="cg-card" href="/collections/food-treats-combo" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Combo_Deals_mob_600x.png?v=1779949599">
              <img src="//headsupfortails.com/cdn/shop/files/Combo_Deals_web_800x.webp?v=1779949595" alt="">
            </picture>
          

        </div>

        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639{
    --pad-top: 0px;
    --pad-lr: 20px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_6BE639 .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__hw_single_banner_6JtTxE" class="shopify-section"><style>
  #shopify-section-template--18887457767486__hw_single_banner_6JtTxE .hw_home_flex{
  --grid-desktop-horizontal-spacing : px;
  --grid-desktop-vertical-spacing : px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
    @media (max-width:1024px){
  #shopify-section-template--18887457767486__hw_single_banner_6JtTxE .hw_home_flex{
  --grid-desktop-horizontal-spacing : 0px;
  --grid-desktop-vertical-spacing : 0px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
  }
  @media (max-width:767px){
  #shopify-section-template--18887457767486__hw_single_banner_6JtTxE .hw_home_flex{
  --grid-desktop-horizontal-spacing : px;
  --grid-desktop-vertical-spacing : px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
  #shopify-section-template--18887457767486__hw_single_banner_6JtTxE   .hw_full_container{
    padding : 0 px;
  }
  }
</style>
<div class="hw_outer WHP_Section5 " data-sequence="5" style="margin-bottom:0;border-bottom:0">
  <div class="hw_head">
    
    
<div class="hw_header_banner" style="margin-bottom:0;">
        <div class="hw_container">
          <a href="#">
            <picture class="hpclazy">
              <source data-srcset="//headsupfortails.com/cdn/shop/files/mob_37c7ec69-e73c-479a-8836-865916231f57.png?v=1782190515" media="(max-width: 766px)">
              <source data-srcset="//headsupfortails.com/cdn/shop/files/web_146ee49b-e5f3-4970-b7d3-0270306a7e48.png?v=1782190529" media="(min-width: 767px)">
              <img data-srcset="//headsupfortails.com/cdn/shop/files/mob_37c7ec69-e73c-479a-8836-865916231f57.png?v=1782190515" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/placeholder_30335504-3901-4b47-8e61-3ac3d4f39373.png?v=1712557520" alt="">
            </picture>
          </a>
        </div>
      </div>
    
  </div>

</div>


</div><div id="shopify-section-template--18887457767486__home_nav_grid_wajhHz" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_wajhHz cg-mobile-carousel-heading" data-sequence="6">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">Big Brands, Bigger Deals</h3>
    
    
      <p class="cg-subheading">Find them all at HPC!</p>
    
  </div>
  

  <div class="cg-grid cg-mobile-carousel" style="
      --cg-columns-d: 6;
      --cg-columns-m: 2;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 3.9;
    ">

    

      
      
      <a class="cg-card" href="/collections/royal-canin-dog-food-cat-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/RC_01_42827704-c6e6-4a6e-b06a-8c8a7cb6db1b_600x.png?v=1782548681">
              <img src="//headsupfortails.com/cdn/shop/files/RC_01_c5bf4629-aa3a-474b-aa96-6f61c9c1a55f_800x.png?v=1782548679" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/nutrimeow" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Nutrimeow_02_939d60e8-c092-4335-a8d8-23ec56237da0_600x.png?v=1782548686">
              <img src="//headsupfortails.com/cdn/shop/files/Nutrimeow_02_5b75d31b-6e92-400b-8e40-038cdf001006_800x.png?v=1782548687" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/farmina" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Farmina_03_d949a035-d52e-49ef-b3b4-dbd27591ff88_600x.png?v=1782548692">
              <img src="//headsupfortails.com/cdn/shop/files/Farmina_03_c1441904-7b86-4bfd-8bcf-1b6e0eb689da_800x.png?v=1782548693" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/sheba" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Sheba_04_73212f7c-4db3-4666-a57b-85ef49c4e22e_600x.png?v=1782548700">
              <img src="//headsupfortails.com/cdn/shop/files/Sheba_04_53a3a1dd-5245-4a84-b547-57e11e053f05_800x.png?v=1782548701" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/whiskas" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/WHISKAS_06_09fbd2ff-15d1-426a-872b-441b8d2b2718_600x.png?v=1782548706">
              <img src="//headsupfortails.com/cdn/shop/files/WHISKAS_06_998a9712-e381-46a1-b58c-98e07ba61069_800x.png?v=1782548707" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/purina-felix" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/Felix_05_d88a9830-1333-4d24-b207-082a3c9beee3_600x.png?v=1782548711">
              <img src="//headsupfortails.com/cdn/shop/files/Felix_05_2c1e5772-f3f6-4be3-aae9-8ace6ff5ea5b_800x.png?v=1782548713" alt="Shop Now">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Shop Now</div>
        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz{
    --pad-top: 0px;
    --pad-lr: 0px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wajhHz .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__home_nav_grid_QfiXxP" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP " data-sequence="7">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">The Best We’ve Ever Made!</h3>
    
    
      <p class="cg-subheading">0% Preservatives | 100% Natural</p>
    
  </div>
  

  <div class="cg-grid " style="
      --cg-columns-d: 4;
      --cg-columns-m: 2;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 4.5;
    ">

    

      
      
      <a class="cg-card" href="/collections/saras-products" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/01_f5ad5c3d-b158-42bd-9256-343704ef63bd_600x.png?v=1782909755">
              <img src="//headsupfortails.com/cdn/shop/files/01_281df983-057f-49df-aedd-9f5a7c3dd135_800x.png?v=1782909754" alt="Try Sara's">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Try Sara's</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/saras-treat" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/02_9435904e-8ece-4038-a097-3fb4dd67f6d9_600x.png?v=1782909766">
              <img src="//headsupfortails.com/cdn/shop/files/02_83970ae2-6665-4e58-a85b-0034a558843b_800x.png?v=1782909765" alt="Natural Treats">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Natural Treats</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/saras-wholesome-fresh-dog-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/03_421ab1f8-1cf6-40b2-88d2-4485f170f8f8_600x.png?v=1782909772">
              <img src="//headsupfortails.com/cdn/shop/files/03_55d620cf-313e-4bec-b09b-570d4677922d_800x.png?v=1782909770" alt="Daily Meals">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Daily Meals</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/bone-broth" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/04_ae86a7a3-9c14-4c0e-a156-9a98c662228c_600x.png?v=1782909778">
              <img src="//headsupfortails.com/cdn/shop/files/04_28a83dbb-3c36-4ab1-872f-bc7a713efd1b_800x.png?v=1782909780" alt="Bone Broth">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Bone Broth</div>
        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP{
    --pad-top: 0px;
    --pad-lr: 20px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_QfiXxP .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__home_nav_grid_wHUCn6" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 " data-sequence="8">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">For Pets, All Summer</h3>
    
    
      <p class="cg-subheading">Shop Before They’re Gone</p>
    
  </div>
  

  <div class="cg-grid " style="
      --cg-columns-d: 4;
      --cg-columns-m: 2;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 4.5;
    ">

    

      
      
      <a class="cg-card" href="/collections/spring-summer-pet-clothing-collection" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/cat_dog_mob_312fe93d-215b-4ffa-b9d0-149553c5c60f_600x.webp?v=1781613431">
              <img src="//headsupfortails.com/cdn/shop/files/cat_dog_web_800x.webp?v=1781613434" alt="T-shirts &amp; Dresses">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">T-shirts &amp; Dresses</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/spring-summer-2026-dog-bedding" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/dog_beds_mob_600x.webp?v=1781613491">
              <img src="//headsupfortails.com/cdn/shop/files/dog_bed_web_800x.webp?v=1781613493" alt="Dog Beds">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Dog Beds</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/collars-leashes-harnesses" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/dog_CLH_mob_600x.webp?v=1781613517">
              <img src="//headsupfortails.com/cdn/shop/files/doh_clh_web_800x.webp?v=1781613514" alt="Walk Gear">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Walk Gear</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/spring-summer-2026-cat-bedding" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/cat_beds_mob_600x.webp?v=1781613528">
              <img src="//headsupfortails.com/cdn/shop/files/cat_bed_web_9c6bac58-ad76-4db1-99fd-f2ef8141b32a_800x.webp?v=1781613525" alt="Cat Beds">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Cat Beds</div>
        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6{
    --pad-top: 0px;
    --pad-lr: 20px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_wHUCn6 .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__home_nac_center_slider_KVEJme" class="shopify-section"><section class="centered-swiper-section HomeGASection2 centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme HomeNav_centerSlider" data-sequence="9">

  <div class="centered-swiper-wrapper">
    
      <div class="cs-heading-container" style="text-align: left;">
        
          <h3 class="cs-heading">For Every Kind Of Pet</h3>
        
        
          <p class="cs-subheading">Stories, care &amp; everything they need</p>
        
      </div>
    
    <div class="swiper centered-swiper centered-swiper-template--18887457767486__home_nac_center_slider_KVEJme">
      <div class="swiper-wrapper">

        

        <div class="swiper-slide">
          <a class="cs-card" href="/collections/cat-toys" style="
              --cs-img-height: 240px;
              --cs-title-align: left;
            ">

            <div class="cs-img-wrap">

              
              

              
                <picture>
                  <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/cat_toys_mob_2acb02b9-c666-47f8-9a38-40242d3dacd8_800x.webp?v=1782199746">
                  <img src="//headsupfortails.com/cdn/shop/files/cat_toys_web_254e84d8-6ff3-45ed-be07-a2c9cbacc65e_1200x.webp?v=1782199745" alt="">
                </picture>
              

            </div>

            

          </a>
        </div>

        

        <div class="swiper-slide">
          <a class="cs-card" href="/collections/dog-grooming" style="
              --cs-img-height: 240px;
              --cs-title-align: left;
            ">

            <div class="cs-img-wrap">

              
              

              
                <picture>
                  <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/grooming_mob_1d82e1a9-26d0-46a4-99a7-a01785c55de6_800x.webp?v=1781699625">
                  <img src="//headsupfortails.com/cdn/shop/files/grooming_web_8b2769f2-06a8-461e-b931-f27169bee14f_1200x.webp?v=1781699628" alt="">
                </picture>
              

            </div>

            

          </a>
        </div>

        

        <div class="swiper-slide">
          <a class="cs-card" href="/collections/nutrimeow" style="
              --cs-img-height: 240px;
              --cs-title-align: left;
            ">

            <div class="cs-img-wrap">

              
              

              
                <picture>
                  <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/nutrimeow_mob_e561b4c7-1dca-4654-b765-36350d106e9f_800x.webp?v=1781699679">
                  <img src="//headsupfortails.com/cdn/shop/files/nutrimeow_web_658d64e1-f0c8-4dce-b756-dbcf74aef867_1200x.webp?v=1781699682" alt="">
                </picture>
              

            </div>

            

          </a>
        </div>

        

      </div>

      
        <div class="swiper-button-prev swiper-button-prev-template--18887457767486__home_nac_center_slider_KVEJme"></div>
        <div class="swiper-button-next swiper-button-next-template--18887457767486__home_nac_center_slider_KVEJme"></div>
      
    </div>

  </div>

</section>


<style>
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme {
  --pad-top: 0px;
  --pad-lr: 0px;
  --pad-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
}

@media(max-width:767px){
  .centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme {
    --pad-top: 0px;
    --pad-lr: 0px;
    --pad-bot: 20px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  }
}
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-heading-container {
  width: 100%;
  margin-bottom: 32px;
  padding-left:62px;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-heading {
  font-size: 28px;
  font-weight: 500;
  margin: 0 0 0px;
  color:#222;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-subheading {
  font-size: 20px;
  font-weight: 300;
  margin: 0;
  color:#222;
}
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .centered-swiper {
  width: 100%;
  padding-right: 0 !important;
  margin-right: 0 !important;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .swiper-slide {
  height: auto;
  transition: transform .3s ease;
}
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-card {
  display: block;
  text-decoration: none;
  color: inherit;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-img-wrap {
  width: 100%;
  overflow: hidden;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-img-wrap img,
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-img-wrap picture img {
  width: 100%;
  height:auto;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-img-wrap:hover img {
  transform: none !important;
}


.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-title {
  margin-top: 14px;
  text-align: var(--cs-title-align);
  font-size: 20px;
  font-weight: 400;
}

.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .swiper-button-prev,
.centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .swiper-button-next {
  color: #000;
}

@media(max-width:767px){
  .centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-heading-container {
    margin-bottom: 16px;
    padding-left:16px;
  }

  .centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .centered-swiper-section-template--18887457767486__home_nac_center_slider_KVEJme .cs-subheading {
    font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
}

</style>

<script>
document.addEventListener("DOMContentLoaded", function () {

  new Swiper('.centered-swiper-template--18887457767486__home_nac_center_slider_KVEJme', {
    centeredSlides: true,
    loop: true,
    grabCursor: true,

    slidesPerView: 1.3,
    spaceBetween: 20,

    breakpoints: {
      0: {
        slidesPerView: 1.1,
        spaceBetween: 12,
      },
      768: {
        slidesPerView: 1.3,
        spaceBetween: 20,
      }
    },

    navigation: {
      nextEl: '.swiper-button-next-template--18887457767486__home_nac_center_slider_KVEJme',
      prevEl: '.swiper-button-prev-template--18887457767486__home_nac_center_slider_KVEJme'
    }
  });

});
</script>



<style> @media (max-width: 767px) {#shopify-section-template--18887457767486__home_nac_center_slider_KVEJme .swiper-button-prev, #shopify-section-template--18887457767486__home_nac_center_slider_KVEJme .swiper-button-next {display: none !important; }} </style></div><div id="shopify-section-template--18887457767486__home_nav_grid_p8HYJU" class="shopify-section"><section class="custom-grid-section HomeGASection custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU " data-sequence="10">

<div class="custom-grid-wrapper">
  
  <div class="cg-heading-container" style="text-align: left;">
    
      <h3 class="cg-heading">Meow Now!</h3>
    
    
      <p class="cg-subheading">Oops, your cat wanted to say “Buy Now!”</p>
    
  </div>
  

  <div class="cg-grid " style="
      --cg-columns-d: 4;
      --cg-columns-m: 2;
      --cg-gap-d: 32px;
      --cg-gap-m: 12px;
      --cg-title-align: center;
      --cg-mobile-fraction: 4.5;
    ">

    

      
      
      <a class="cg-card" href="/collections/cat-dry-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/dry_food_mob_573e0b8b-a88b-4c86-b09d-cbe53e46fe22_600x.webp?v=1781783545">
              <img src="//headsupfortails.com/cdn/shop/files/dry_food_web_394681e5-6a9f-4956-a9f3-94de8b8136b9_800x.webp?v=1781783540" alt="Cat Dry Food">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Cat Dry Food</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/wet-cat-food" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/wet_food_mob_ceab7a4d-e6f5-4fd0-9126-0ce0dd163787_600x.webp?v=1781783564">
              <img src="//headsupfortails.com/cdn/shop/files/wet_food_web_4d42b783-e3ae-4d7d-819d-00f8f3bf853d_800x.webp?v=1781783563" alt="Cat Wet Food">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Cat Wet Food</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/pet-kennels-carriers" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/crates_mob_600x.webp?v=1781783592">
              <img src="//headsupfortails.com/cdn/shop/files/crates_web_800x.webp?v=1781783594" alt="Cat Carrier">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Cat Carrier</div>
        
      </a>
    

      
      
      <a class="cg-card" href="/collections/cat-litter-accessories" style="
          --cg-img-height: auto;
        ">
        <div class="cg-img-wrap">

          
          

          
            <picture>
              <source media="(max-width: 768px)" srcset="//headsupfortails.com/cdn/shop/files/litter_mob_910440bc-57da-47c1-a030-4beac718faca_600x.webp?v=1781783606">
              <img src="//headsupfortails.com/cdn/shop/files/litter_web_9cb4293b-f5a8-4270-9820-6d8fc8fae207_800x.webp?v=1781783603" alt="Cat Litter">
            </picture>
          

        </div>

        
          <div class="cg-title HomeGaTitle">Cat Litter</div>
        
      </a>
    
  </div>

</div>

</section>

<style>
.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU {
  --pad-top: 0px;
  --pad-lr: 62px;
  --pad-bot: 0px;

  --mar-top: 0px;
  --mar-lr: 0px;
  --mar-bot: 40px;

  padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
  margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
}

@media(max-width:768px){
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU{
    --pad-top: 0px;
    --pad-lr: 20px;
    --pad-bot: 0px;

    --mar-top: 0px;
    --mar-lr: 0px;
    --mar-bot: 40px;

    padding: var(--pad-top) var(--pad-lr) var(--pad-bot);
    margin: var(--mar-top) var(--mar-lr) var(--mar-bot);
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU * {
  box-sizing: border-box;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .custom-grid-wrapper {
  margin: auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-heading-container {
  margin-bottom: 32px;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-heading {
  margin: 0 0 0px;
  color: #222;
  font-size: 28px;
  font-weight: 500;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-subheading {
  margin: 0;
  color: #222;
  font-size: 20px;
  font-weight: 300;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-grid {
  display: grid;
  grid-template-columns: repeat(var(--cg-columns-d), 1fr);
  gap: var(--cg-gap-d);
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-grid {
    grid-template-columns: repeat(var(--cg-columns-m), 1fr);
    gap: var(--cg-gap-m);
    overflow-x: auto;
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-mobile-carousel {
    display: flex !important;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--cg-gap-m);
  }

  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-mobile-carousel .cg-card {
    min-width: calc(100% / var(--cg-mobile-fraction));
    scroll-snap-align: start;
  }
}
.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}
.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-img-wrap {
  width: 100%;
  overflow: hidden;
  font-size:0px;
}
.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-img-wrap img {
  width: 100%;
  height:auto;
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-img-wrap:hover img {
}

.custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-title {
  text-align: var(--cg-title-align);
  color: #333;
  font-size: 20px;
  font-weight: 400;
  padding: 16px 10px;
}

@media(max-width:1024px){
    .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-title {
      font-size: 14px;
        font-weight: 400;
        padding: 10px 0px;
    }
}
@media(max-width:767px){
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU  .cg-mobile-carousel{
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU  .cg-mobile-carousel::-webkit-scrollbar {
    display: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU  .cg-mobile-carousel {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-heading-container {
    margin-bottom: 16px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-heading {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.2px !important;
    line-height: 28px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-subheading {
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      opacity: 0.9;
      margin-top: 2px;
      letter-spacing: -0.2px !important;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-title {
        padding: 10px 0px 0px 0px;
        font-size: 17px;
        font-weight: 500;
        letter-spacing: -0.2px !important;
        line-height: 22px;
        color:#222;
    }
  .custom-grid-section .cg-grid{
    row-gap:20px;
  }
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU.cg-mobile-carousel-heading .cg-heading-container{
  }
  .cg-mobile-carousel-heading{
    padding-left:16px;
  }
  

}

@media(max-width:500px){
  .custom-grid-section-template--18887457767486__home_nav_grid_p8HYJU .cg-title {
        font-size: 16px;
    }

}

</style>



</div><div id="shopify-section-template--18887457767486__hw_single_banner_DCp6GA" class="shopify-section"><style>
  #shopify-section-template--18887457767486__hw_single_banner_DCp6GA .hw_home_flex{
  --grid-desktop-horizontal-spacing : px;
  --grid-desktop-vertical-spacing : px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
    @media (max-width:1024px){
  #shopify-section-template--18887457767486__hw_single_banner_DCp6GA .hw_home_flex{
  --grid-desktop-horizontal-spacing : 0px;
  --grid-desktop-vertical-spacing : 0px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
  }
  @media (max-width:767px){
  #shopify-section-template--18887457767486__hw_single_banner_DCp6GA .hw_home_flex{
  --grid-desktop-horizontal-spacing : px;
  --grid-desktop-vertical-spacing : px;
        column-gap: var(--grid-desktop-horizontal-spacing);
      row-gap: var(--grid-desktop-vertical-spacing);
  }
  #shopify-section-template--18887457767486__hw_single_banner_DCp6GA   .hw_full_container{
    padding : 0 px;
  }
  }
</style>
<div class="hw_outer WHP_Section13 " data-sequence="13" style="margin-bottom:0;border-bottom:0">
  <div class="hw_head">
    
    
<div class="hw_header_banner" style="margin-bottom:0;">
        <div class="hw_container">
          <a href="http://onelink.to/hpc">
            <picture class="hpclazy">
              <source data-srcset="//headsupfortails.com/cdn/shop/files/mob_web_9b6efea6-4b9b-4cfe-8670-c3bd17516e70.png?v=1779442636" media="(max-width: 766px)">
              <source data-srcset="//headsupfortails.com/cdn/shop/files/web_banner_55fad0e3-a204-48a3-b7ed-33b06ed8cac1.webp?v=1779442602" media="(min-width: 767px)">
              <img data-srcset="//headsupfortails.com/cdn/shop/files/mob_web_9b6efea6-4b9b-4cfe-8670-c3bd17516e70.png?v=1779442636" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/placeholder_30335504-3901-4b47-8e61-3ac3d4f39373.png?v=1712557520" alt="">
            </picture>
          </a>
        </div>
      </div>
    
  </div>

</div>


</div>
    </main>` }} />
    </div>
  );
}

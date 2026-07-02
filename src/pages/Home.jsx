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



</div><div id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV" class="shopify-section"><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-card.css?v=104337147895704490061782735767" rel="stylesheet" type="text/css" media="all">
<link href="//headsupfortails.com/cdn/shop/t/937/assets/component-price.css?v=165053594569745975521782735767" rel="stylesheet" type="text/css" media="all">
<style>


   .hw_outer_slider #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV {
--slide-widths :  18.181818181818183%;
    --grid-desktop-horizontal-spacing : 20px;
      padding-bottom: 50px;
  }
    #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV {
--slide-widths :  18.181818181818183%;
    --grid-desktop-horizontal-spacing : 20px;
        padding-bottom: 0px;
  }
#shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-wrapper{
}
 #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-slide{
width:calc(var(--slide-widths) - var(--grid-desktop-horizontal-spacing) * (5.5 - 1) / 5.5) ;
   margin-right: var(--grid-desktop-horizontal-spacing);
   box-sizing: border-box;
   display: flex;
    flex-wrap: wrap;
    height: auto;
    flex-direction: column;
   justify-content:space-between;
 } 
   #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-slide:last-child{
     margin-right:0;
   }
  .dekstop_block{
  display:flex;
}
.mobile_block{
  display:none;
}

  @media (max-width:1024px){
    #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-slide{
width:calc(33.3% - var(--grid-desktop-horizontal-spacing) * (2.2 - 1) / 2.2) ;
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
     .hw_outer_slider #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV {
--slide-widths :  45.45454545454545%;
    --grid-desktop-horizontal-spacing : 8px;
      padding-bottom: 30px;
  }
    #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV{
--slide-widths :  45.45454545454545%;
    --grid-desktop-horizontal-spacing : 8px;
  }
      #shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-slide{
width:calc(var(--slide-widths) - var(--grid-desktop-horizontal-spacing) * (2.2 - 1) / 2.2) ;
   margin-right: var(--grid-desktop-horizontal-spacing);
 } 
 
  }
</style>
    <section class="hw_outer_slider WHP_Section11 " data-sequence="11">
    <div class="hw_head">
       
        
         <div class="hw_head_inner">
           <div class="hw_container">
             <h3>Wondering What Your Cat Wants?</h3>
          <p>Quick Add-To-Carts!</p>
        </div>
          </div>
        
    </div>

      
        <div class="hw_full_container">
       
          
            <div class="bb_tabs">
                <ul class="d-flexul" style={{ display: 'flex', overflowX: 'auto', whiteSpace: 'nowrap', gap: '15px', paddingBottom: '10px', scrollbarWidth: 'none' }}>
                   
                    
                    <li><a href="#" onClick={(e) => e.preventDefault()}>🧶 Cat Toys</a></li>
                      
                   
                    
                    <li><a href="#" onClick={(e) => e.preventDefault()}>🚽 Toilet Trays</a></li>
                      
                   
                    
                    <li><a href="#" onClick={(e) => e.preventDefault()}>🍡 Cat Treats</a></li>
                      
                   
                    
                    <li><a href="#" onClick={(e) => e.preventDefault()}>🐈 Cat Beds</a></li>
                      
                   
                    
                   
                    
                   
                    
                   
                    
                  
                    
                </ul>
                
            </div>
            
        </div>
            <div class="products_tabs">
        <div class="hw_full_container">

         

          <div class="WonderingWhatYourCatWants_1">
            <div class="swiper hw_lft_padding" id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV"> <!-- slider 1 -->


                <div class="bb_cardfull swiper-wrapper" style={{ display: 'flex', overflowX: 'auto', flexWrap: 'nowrap', gap: '15px', paddingBottom: '20px', scrollbarWidth: 'none' }}>
                        
				     
                     
				     
                     
				     
                     
				     
                     
				     
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-meow-monsters-butterfly-cat-toy">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/products/HPCMeowMonstersButterflyCatToyMadefromRecycledCotton_60efa3a7-e646-4ad6-8bfe-153c6ab03951.jpg?v=1757410551">
            <img data-srcset="//headsupfortails.com/cdn/shop/products/HPCMeowMonstersButterflyCatToyMadefromRecycledCotton_60efa3a7-e646-4ad6-8bfe-153c6ab03951.jpg?v=1757410551&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Meow Monsters Butterfly Cat Toy Made from Recycled Cotton - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.33</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-meow-monsters-butterfly-cat-toy">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-meow-monsters-butterfly-cat-toy">
              <p>HPC Meow Monsters Butterfly Cat Toy Made ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4686255718462">
  
   
      <span class="hw_productPrice" content="">
      ₹174.30</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹249</span>
    <span class="hw_offs">
      (30%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_4686255718462" value="32309299445822">
                  <div class="product-form__buttonss clsNewbtnsBox_4686255718462">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-meow-monsters-butterfly-cat-toy" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="4686255718462"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-cherrie-rattle-toy-for-cat-pink">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Upto 10%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1081copy.jpg?v=1779098284">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1081copy.jpg?v=1779098284&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Cherrie Rattle Toy For Cat - Pink">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-cherrie-rattle-toy-for-cat-pink">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-cherrie-rattle-toy-for-cat-pink">
              <p>HPC Cherrie Rattle Toy For Cat - Pink</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8088555225150">
  
    <span class="hw_productPrice" content="">
      
      ₹399
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8088555225150" value="42782293786686">
                  <div class="product-form__buttonss clsNewbtnsBox_8088555225150">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-cherrie-rattle-toy-for-cat-pink" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8088555225150"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-merry-buddies-plush-toys">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/HPCTY952_4.jpg?v=1757401977">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/HPCTY952_4.jpg?v=1757401977&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Merry Buddies Plush Toys With Catnip For Cat - Beige &amp; Red - Set Of 2 - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-merry-buddies-plush-toys">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-merry-buddies-plush-toys">
              <p>HPC Merry Buddies Plush Toys With Catnip ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7730819039294">
  
   
      <span class="hw_productPrice" content="">
      ₹299.40</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹499</span>
    <span class="hw_offs">
      (40%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7730819039294" value="41539760521278">
                  <div class="product-form__buttonss clsNewbtnsBox_7730819039294">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-merry-buddies-plush-toys" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7730819039294"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-fruitastic-plush-cat-toys-with-catnip-red-yellow-set-of-2">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Upto 10%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1048copy.jpg?v=1779098195">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1048copy.jpg?v=1779098195&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Fruitastic Plush Toys With Catnip For Cat - Red &amp; Yellow - Set Of 2">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-fruitastic-plush-cat-toys-with-catnip-red-yellow-set-of-2">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-fruitastic-plush-cat-toys-with-catnip-red-yellow-set-of-2">
              <p>HPC Fruitastic Plush Toys With Catnip For...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8088553291838">
  
    <span class="hw_productPrice" content="">
      
      ₹549
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8088553291838" value="42782287855678">
                  <div class="product-form__buttonss clsNewbtnsBox_8088553291838">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-fruitastic-plush-cat-toys-with-catnip-red-yellow-set-of-2" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8088553291838"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-hoppity-plush-toy-with-catnip">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/HPCTY921_2.jpg?v=1757401987">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/HPCTY921_2.jpg?v=1757401987&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Hoppity Plush Toy With Catnip For Cat - Multicolor - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-hoppity-plush-toy-with-catnip">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-hoppity-plush-toy-with-catnip">
              <p>HPC Hoppity Plush Toy For Cat With Catnip...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7730805604414">
  
   
      <span class="hw_productPrice" content="">
      ₹195.30</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹279</span>
    <span class="hw_offs">
      (30%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7730805604414" value="41539698524222">
                  <div class="product-form__buttonss clsNewbtnsBox_7730805604414">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-hoppity-plush-toy-with-catnip" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7730805604414"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/tlc-knotty-rattle-ball-interactive-toy">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Upto 10%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1735.jpg?v=1757401599">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1735.jpg?v=1757401599&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="TLC Knotty Rattle Ball Interactive Toy For Cat - Red &amp; Pink - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/tlc-knotty-rattle-ball-interactive-toy">Tail Lovers Company</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/tlc-knotty-rattle-ball-interactive-toy">
              <p>TLC Knotty Rattle Ball Interactive Toy For...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7778123382846">
  
    <span class="hw_productPrice" content="">
      
      ₹121
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7778123382846" value="41688085299262">
                  <div class="product-form__buttonss clsNewbtnsBox_7778123382846">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="tlc-knotty-rattle-ball-interactive-toy" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7778123382846"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/tlc-plush-ball-interactive-toy">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Upto 10%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1677.jpg?v=1757407151">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1677.jpg?v=1757407151&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="TLC Plush Ball Interactive Toy For Cat - Multicolor - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/tlc-plush-ball-interactive-toy">Tail Lovers Company</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/tlc-plush-ball-interactive-toy">
              <p>TLC Plush Ball Interactive Toy For Cat - M...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7769683623998">
  
    <span class="hw_productPrice" content="">
      
      ₹149
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7769683623998" value="41658205667390">
                  <div class="product-form__buttonss clsNewbtnsBox_7769683623998">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="tlc-plush-ball-interactive-toy" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7769683623998"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/tlc-toy-for-cats-with-pom-pom-yellow">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_7627.jpg?v=1757402317">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_7627.jpg?v=1757402317&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="TLC Steel Wand Toy For Cats With Pom Pom - Yellow - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/tlc-toy-for-cats-with-pom-pom-yellow">Tail Lovers Company</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/tlc-toy-for-cats-with-pom-pom-yellow">
              <p>TLC Steel Wand Toy For Cats With Pom Pom -...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7718804095038">
  
   
      <span class="hw_productPrice" content="">
      ₹209.30</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹299</span>
    <span class="hw_offs">
      (30%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7718804095038" value="41475442180158">
                  <div class="product-form__buttonss clsNewbtnsBox_7718804095038">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="tlc-toy-for-cats-with-pom-pom-yellow" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7718804095038"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-chipper-chirpers-plush-toy-with-catnip-for-cat">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_3610.jpg?v=1757402160">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_3610.jpg?v=1757402160&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Chipper Chirpers Plush Toy With Catnip For Cat - Multicolor - Set Of 2 - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-chipper-chirpers-plush-toy-with-catnip-for-cat">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-chipper-chirpers-plush-toy-with-catnip-for-cat">
              <p>HPC Chipper Chirpers Plush Toy With Catni...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7727635988542">
  
   
      <span class="hw_productPrice" content="">
      ₹279.30</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹399</span>
    <span class="hw_offs">
      (30%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7727635988542" value="41525843656766">
                  <div class="product-form__buttonss clsNewbtnsBox_7727635988542">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-chipper-chirpers-plush-toy-with-catnip-for-cat" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7727635988542"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
             
                  
                      <div class="swiper-slide ">                      
                      <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-sweeties-plush-toys-with-catnip-for-cat-multicolor-set-of-2">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Upto 10%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1062copy_1.jpg?v=1779109281">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_1062copy_1.jpg?v=1779109281&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Sweeties Plush Toys With Catnip For Cat - Multicolor - Set Of 2">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-sweeties-plush-toys-with-catnip-for-cat-multicolor-set-of-2">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-sweeties-plush-toys-with-catnip-for-cat-multicolor-set-of-2">
              <p>HPC Sweeties Plush Toys With Catnip For C...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8088558731326">
  
    <span class="hw_productPrice" content="">
      
      ₹549
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8088558731326" value="42782299914302">
                  <div class="product-form__buttonss clsNewbtnsBox_8088558731326">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-sweeties-plush-toys-with-catnip-for-cat-multicolor-set-of-2" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8088558731326"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>


                    </div>
					   
                  
				  
                     
				     
                     
				     
                     
				     
                    

                </div>

                  <div class="hw_swiper_pagin">
                        <div class="slide_bullets">
                          <div class="hw_show_progressbar">
                          <div class="swiper-pagination"></div>
                          </div>
                          <div class="hw_swiper_arrow hw_show_arrow">
                              <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                          </div>
                          </div>  
               </div> 
            </div>
 </div>
          <div class="WonderingWhatYourCatWants_2" style="display:none">
          <div class="swiper hw_lft_padding" id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV">


                <div class="bb_cardfull swiper-wrapper">
				   
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/trixie-vico-cat-litter-tray-with-hood-black-white">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/products/TrixieVicoCatLitterTraywithHood-BlackWhite-23x16x16inch.jpg?v=1757406207">
            <img data-srcset="//headsupfortails.com/cdn/shop/products/TrixieVicoCatLitterTraywithHood-BlackWhite-23x16x16inch.jpg?v=1757406207&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Trixie Vico Cat Litter Tray with Hood - Black/White - 23 x 16 x 16 inch - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.91</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/trixie-vico-cat-litter-tray-with-hood-black-white">Trixie</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/trixie-vico-cat-litter-tray-with-hood-black-white">
              <p>Trixie Vico Cat Litter Tray with Hood - Gr...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4690658983998">
  
    <span class="hw_productPrice" content="">
      
      ₹2,750
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_4690658983998" value="32322961375294">
                  <div class="product-form__buttonss clsNewbtnsBox_4690658983998">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="trixie-vico-cat-litter-tray-with-hood-black-white" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="4690658983998"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-gizmo-cat-litter-tray-with-rim">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/SavicGizmoCatLitterTraywithRim-Mocha_01.jpg?v=1757406145">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/SavicGizmoCatLitterTraywithRim-Mocha_01.jpg?v=1757406145&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Gizmo Cat Litter Tray with Rim - Mocha_01">
          </picture><div class="hw_product_review">
         
          <p>4.6</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-gizmo-cat-litter-tray-with-rim">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-gizmo-cat-litter-tray-with-rim">
              <p>Savic Gizmo Cat Litter Tray with Rim - Mocha</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4723709607998">
  
    <span class="hw_productPrice" content="">
      
      ₹925
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/savic-gizmo-cat-litter-tray-with-rim" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-gizmo-cat-litter-tray-with-rim-blue-20-x-14-x-5-inches">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/SavicGizmoCatLitterTraywithRim-Blue-20x14x5inches_1.jpg?v=1757406143">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/SavicGizmoCatLitterTraywithRim-Blue-20x14x5inches_1.jpg?v=1757406143&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Gizmo Cat Litter Tray with Rim - Blue - 20 x 14 x 5 inches_01">
          </picture><div class="hw_product_review">
         
          <p>4.67</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-gizmo-cat-litter-tray-with-rim-blue-20-x-14-x-5-inches">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-gizmo-cat-litter-tray-with-rim-blue-20-x-14-x-5-inches">
              <p>Savic Gizmo Cat Litter Tray with Rim - Blu...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4723710492734">
  
    <span class="hw_productPrice" content="">
      
      ₹1,175
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_4723710492734" value="39634100650046">
                  <div class="product-form__buttonss clsNewbtnsBox_4723710492734">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-gizmo-cat-litter-tray-with-rim-blue-20-x-14-x-5-inches" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="4723710492734"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-figaro-oval-cat-litter-tray-rim-grey-white-22x19x6-inches">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/SavicFigaroOvalCatLitterTray_Rim-GreyWhite-22x19x6inch_3.jpg?v=1757406395">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/SavicFigaroOvalCatLitterTray_Rim-GreyWhite-22x19x6inch_3.jpg?v=1757406395&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Figaro Oval Cat Litter Tray + Rim - Grey/White - 22 x 19 x 6 inch_01">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-figaro-oval-cat-litter-tray-rim-grey-white-22x19x6-inches">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-figaro-oval-cat-litter-tray-rim-grey-white-22x19x6-inches">
              <p>Savic Figaro Oval Cat Litter Tray + Rim - ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2357230731326">
  
    <span class="hw_productPrice" content="">
      
      ₹1,495
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_2357230731326" value="20697588760638">
                  <div class="product-form__buttonss clsNewbtnsBox_2357230731326">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-figaro-oval-cat-litter-tray-rim-grey-white-22x19x6-inches" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="2357230731326"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-nestor-cat-toilet-cold-grey">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/products/SavicNestorCatToilet-ColdGrey-14.8x14.8x23inch.jpg?v=1757406558">
            <img data-srcset="//headsupfortails.com/cdn/shop/products/SavicNestorCatToilet-ColdGrey-14.8x14.8x23inch.jpg?v=1757406558&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Nestor Cat Toilet - Cold Grey - 14.8 x 14.8 x 23 inch - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.67</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-nestor-cat-toilet-cold-grey">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-nestor-cat-toilet-cold-grey">
              <p>Savic Nestor Cat Toilet - Cold Grey - 22 x...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2026684252222">
  
    <span class="hw_productPrice" content="">
      
      ₹2,550
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_2026684252222" value="18647927357502">
                  <div class="product-form__buttonss clsNewbtnsBox_2026684252222">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-nestor-cat-toilet-cold-grey" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="2026684252222"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/trixie-berto-top-litter-tray-three-parts-separating-system">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/products/TrixieBertoTopLitterTray-ThreePartsSeparatingSystem-23x15x17inch.jpg?v=1757406213">
            <img data-srcset="//headsupfortails.com/cdn/shop/products/TrixieBertoTopLitterTray-ThreePartsSeparatingSystem-23x15x17inch.jpg?v=1757406213&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Trixie Berto Top Litter Tray - Three Parts Separating System - 23 x 15 x 17 inch - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/trixie-berto-top-litter-tray-three-parts-separating-system">Trixie</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/trixie-berto-top-litter-tray-three-parts-separating-system">
              <p>Trixie Berto Top Litter Tray - Three Parts...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4690657968190">
  
    <span class="hw_productPrice" content="">
      
      ₹5,250
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_4690657968190" value="32322959147070">
                  <div class="product-form__buttonss clsNewbtnsBox_4690657968190">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="trixie-berto-top-litter-tray-three-parts-separating-system" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="4690657968190"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-hop-in-modern-cat-litter-tray-anthracite-23-x-15-3-x-15-5-inch">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/products/SavicHopInModernCatLitterTray-Anthracite-22.6x14.8x14.8inch.jpg?v=1757406587">
            <img data-srcset="//headsupfortails.com/cdn/shop/products/SavicHopInModernCatLitterTray-Anthracite-22.6x14.8x14.8inch.jpg?v=1757406587&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Hop In Modern Cat Litter Tray - Anthracite - 22.6 x 14.8 x 14.8 inch - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.86</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-hop-in-modern-cat-litter-tray-anthracite-23-x-15-3-x-15-5-inch">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-hop-in-modern-cat-litter-tray-anthracite-23-x-15-3-x-15-5-inch">
              <p>Savic Hop In Modern Cat Litter Tray - Anth...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2026681270334">
  
    <span class="hw_productPrice" content="">
      
      ₹3,550
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_2026681270334" value="18647924244542">
                  <div class="product-form__buttonss clsNewbtnsBox_2026681270334">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-hop-in-modern-cat-litter-tray-anthracite-23-x-15-3-x-15-5-inch" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="2026681270334"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-iriz-cat-litter-tray-with-rim-grey-20x15x6-inches">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/SavicIsisCatLitterTraywithRim-Grey-19.5x14.4x5.5inch_2.jpg?v=1757406621">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/SavicIsisCatLitterTraywithRim-Grey-19.5x14.4x5.5inch_2.jpg?v=1757406621&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Isis Cat Litter Tray with Rim - Grey - 19.5 x 14.4 x 5.5 inch_01">
          </picture><div class="hw_product_review">
         
          <p>4.75</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-iriz-cat-litter-tray-with-rim-grey-20x15x6-inches">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-iriz-cat-litter-tray-with-rim-grey-20x15x6-inches">
              <p>Savic Iriz Cat Litter Tray with Rim - Grey...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2026675142718">
  
    <span class="hw_productPrice" content="">
      
      ₹995
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_2026675142718" value="18647915364414">
                  <div class="product-form__buttonss clsNewbtnsBox_2026675142718">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-iriz-cat-litter-tray-with-rim-grey-20x15x6-inches" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="2026675142718"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/savic-nestor-jumbo-cat-toilet-white-bluestone-26-x-19-x-18-inch">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/5411388920012.jpg?v=1757408454">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/5411388920012.jpg?v=1757408454&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Savic Nestor Jumbo Cat Toilet - White-Bluestone - 26 x 19 x 18 inch - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/savic-nestor-jumbo-cat-toilet-white-bluestone-26-x-19-x-18-inch">Savic</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/savic-nestor-jumbo-cat-toilet-white-bluestone-26-x-19-x-18-inch">
              <p>Savic Nestor Jumbo Cat Toilet - White-Blue...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7163473428542">
  
    <span class="hw_productPrice" content="">
      
      ₹5,750
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7163473428542" value="40074718904382">
                  <div class="product-form__buttonss clsNewbtnsBox_7163473428542">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="savic-nestor-jumbo-cat-toilet-white-bluestone-26-x-19-x-18-inch" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7163473428542"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                
                  
                    <div class="bb_blgcard swiper-slide">
                           <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/trixie-self-cleaning-litter-tray-white-55-5-x-53-x-52-cm">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/4011905400402_2_24c739bc-73fd-4458-9d05-625e1945d513.jpg?v=1761540347">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/4011905400402_2_24c739bc-73fd-4458-9d05-625e1945d513.jpg?v=1761540347&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Trixie Self-Cleaning Litter Tray For Cat - White - 55.5 x 53 x 52 cm - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/trixie-self-cleaning-litter-tray-white-55-5-x-53-x-52-cm">Trixie</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/trixie-self-cleaning-litter-tray-white-55-5-x-53-x-52-cm">
              <p>Trixie Self-Cleaning Litter Tray For Cat -...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7933911826494">
  
    <span class="hw_productPrice" content="">
      
      ₹49,999
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7933911826494" value="42181843583038">
                  <div class="product-form__buttonss clsNewbtnsBox_7933911826494">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="trixie-self-cleaning-litter-tray-white-55-5-x-53-x-52-cm" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7933911826494"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					
                  
				     
                     
				     
                     
				     
                    

                </div>

                     <div class="hw_swiper_pagin">
                        <div class="slide_bullets">
                          <div class="hw_show_progressbar">
                          <div class="swiper-pagination"></div>
                          </div>
                          <div class="hw_swiper_arrow hw_show_arrow">
                              <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                          </div>
                        </div>  

            </div> 
          </div>
         <!-- slider1 ends -->
         </div>  
          <div class="WonderingWhatYourCatWants_3" style="display:none">
			<div class="swiper hw_lft_padding" id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV">


                <div class="bb_cardfull swiper-wrapper">
				    
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/meowsi-by-hpc-salmon-chicken-soft-cat-treats-50-gm-1">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/SoftTreat_sSalmonWithTreats.jpg?v=1757396517">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/SoftTreat_sSalmonWithTreats.jpg?v=1757396517&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Meowsi by HPC Salmon &amp; Chicken Soft Cat Treats, 50 gm, features a pink packaging with a cat graphic and treats displayed.">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/meowsi-by-hpc-salmon-chicken-soft-cat-treats-50-gm-1">Meowsi</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/meowsi-by-hpc-salmon-chicken-soft-cat-treats-50-gm-1">
              <p>Meowsi Salmon &amp; Chicken Soft Cat Treat...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7765471363134">
  
    <span class="hw_productPrice" content="">
      
      ₹149
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/meowsi-by-hpc-salmon-chicken-soft-cat-treats-50-gm-1" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/sheba-cat-food-maguro-tuna-seafood-flavour-pack-of-12-12-x-48-gms">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/4902397840879.jpg?v=1757398915">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/4902397840879.jpg?v=1757398915&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Sheba Melty Maguro Tuna &amp; Seafood Flavour Cat Treat - 48 gm Packs - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.89</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/sheba-cat-food-maguro-tuna-seafood-flavour-pack-of-12-12-x-48-gms">Sheba</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/sheba-cat-food-maguro-tuna-seafood-flavour-pack-of-12-12-x-48-gms">
              <p>Sheba Melty Premium Maguro Selection Tuna ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2239219171390">
  
    <span class="hw_productPrice" content="">
      
      ₹120
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/sheba-cat-food-maguro-tuna-seafood-flavour-pack-of-12-12-x-48-gms" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/happi-skippi-catnibbs-chicken-cat-treat">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/HappiSkippiCatnibbsChickenDentalChewy_YummyCatTreats-60gm.jpg?v=1757396682">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/HappiSkippiCatnibbsChickenDentalChewy_YummyCatTreats-60gm.jpg?v=1757396682&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Happi Skippi Catnibbs Chicken Dental Chewy &amp; Yummy Cat Treat - 60 gm - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/happi-skippi-catnibbs-chicken-cat-treat">Happi Skippi</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/happi-skippi-catnibbs-chicken-cat-treat">
              <p>Happi Skippi Catnibbs Chicken Dental Chewy...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7728791617598">
  
   
      <span class="hw_productPrice" content="">
      ₹374.25</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹499</span>
    <span class="hw_offs">
      (25%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7728791617598" value="41532217065534">
                  <div class="product-form__buttonss clsNewbtnsBox_7728791617598">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="happi-skippi-catnibbs-chicken-cat-treat" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7728791617598"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/meowsi-by-hpc-cat-treats-chicken-crunchies-35-g">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/CrunchiesChicken-2_1523cf3d-4bb1-433c-ae30-91dc82787818.jpg?v=1773142361">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/CrunchiesChicken-2_1523cf3d-4bb1-433c-ae30-91dc82787818.jpg?v=1773142361&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Meowsi by HPC Cat Treats Combo - Non-Veg (Pack of 3) - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.86</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/meowsi-by-hpc-cat-treats-chicken-crunchies-35-g">Meowsi</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/meowsi-by-hpc-cat-treats-chicken-crunchies-35-g">
              <p>Meowsi by HPC Cat Treats - Chicken Crunch...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_4431351185470">
  
    <span class="hw_productPrice" content="">
      
      ₹199
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/meowsi-by-hpc-cat-treats-chicken-crunchies-35-g" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/signature-grain-zero-woow-creamy-salmon-cat-kitten-lickable-treats-75-g">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/8906125484201.jpg?v=1757397348">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/8906125484201.jpg?v=1757397348&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Signature Grain Zero Woow Creamy Salmon Lickable Treats For Cat &amp; Kitten - 75 g - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/signature-grain-zero-woow-creamy-salmon-cat-kitten-lickable-treats-75-g">Signature</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/signature-grain-zero-woow-creamy-salmon-cat-kitten-lickable-treats-75-g">
              <p>Signature Grain Zero Woow Creamy Salmon Li...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7295268061246">
  
   
      <span class="hw_productPrice" content="">
      ₹89.10</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹99</span>
    <span class="hw_offs">
      (10%)</span>
    </div>
  
  
</div>



  <div class="persolised_btn">
    <a href="/products/signature-grain-zero-woow-creamy-salmon-cat-kitten-lickable-treats-75-g" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/applaws-100-natural-whole-tuna-loin-cat-treat">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/ApplawsCatWetComplementaryPetTreatFoodwithTunaLoin30g_2.png?v=1757396756">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/ApplawsCatWetComplementaryPetTreatFoodwithTunaLoin30g_2.png?v=1757396756&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Applaws 100% Natural Whole Tuna Loin Cat Treat - 30 gm - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/applaws-100-natural-whole-tuna-loin-cat-treat">Applaws</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/applaws-100-natural-whole-tuna-loin-cat-treat">
              <p>Applaws 100% Natural Whole Tuna Loin Cat T...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7701328265278">
  
    <span class="hw_productPrice" content="">
      
      ₹270
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7701328265278" value="41404886057022">
                  <div class="product-form__buttonss clsNewbtnsBox_7701328265278">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="applaws-100-natural-whole-tuna-loin-cat-treat" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7701328265278"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/meowsi-by-hpc-dehydrated-anchovies-crunchies-cat-treats-35-g">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/CrunchiesAnchovies-2_44c9a6b1-56a2-4613-851a-5bb8c02a5158.jpg?v=1773142361">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/CrunchiesAnchovies-2_44c9a6b1-56a2-4613-851a-5bb8c02a5158.jpg?v=1773142361&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Meowsi by HPC Cat Treats Combo - Non-Veg (Pack of 3) - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.91</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/meowsi-by-hpc-dehydrated-anchovies-crunchies-cat-treats-35-g">Meowsi</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/meowsi-by-hpc-dehydrated-anchovies-crunchies-cat-treats-35-g">
              <p>Meowsi by HPC Dehydrated Anchovies Crunch...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_6631428030526">
  
    <span class="hw_productPrice" content="">
      
      ₹199
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/meowsi-by-hpc-dehydrated-anchovies-crunchies-cat-treats-35-g" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/sheba-cat-food-sasami-chicken-flavour-pack-of-12-12-x-48-gms">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/4902397840947.jpg?v=1757398919">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/4902397840947.jpg?v=1757398919&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Sheba Melty Sasami Chicken Flavour Cat Treat - 48 gm Packs - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.92</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/sheba-cat-food-sasami-chicken-flavour-pack-of-12-12-x-48-gms">Sheba</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/sheba-cat-food-sasami-chicken-flavour-pack-of-12-12-x-48-gms">
              <p>Sheba Melty Premium Sasami Selection Chick...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_2238891196478">
  
    <span class="hw_productPrice" content="">
      
      ₹120
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/sheba-cat-food-sasami-chicken-flavour-pack-of-12-12-x-48-gms" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/meowsi-by-hpc-chicken-fish-cranberry-power-bites-cat-treats">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/PowerBiteCranberryWithTreats.jpg?v=1757396502">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/PowerBiteCranberryWithTreats.jpg?v=1757396502&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Meowsi by HPC Chicken, Fish &amp; Cranberry Power Bites Cat Treats, 50 gm, supports bladder health with high protein.">
          </picture><div class="hw_product_review">
         
          <p>4.5</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/meowsi-by-hpc-chicken-fish-cranberry-power-bites-cat-treats">Meowsi</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/meowsi-by-hpc-chicken-fish-cranberry-power-bites-cat-treats">
              <p>Meowsi Chicken, Fish &amp; Cranberry Power...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7765479227454">
  
   
      <span class="hw_productPrice" content="">
      ₹134.10</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹149</span>
    <span class="hw_offs">
      (10%)</span>
    </div>
  
  
</div>



  <div class="persolised_btn">
    <a href="/products/meowsi-by-hpc-chicken-fish-cranberry-power-bites-cat-treats" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/sheba-melty-spoons-creamy-chicken-chicken-shreds-cat-treat">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
                          <p class="sales_label_card" style="">
                                    Extra 5%
                          </p>
                            
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/6914973706675_1copy.jpg?v=1766042919">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/6914973706675_1copy.jpg?v=1766042919&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="Sheba Melty Spoons Creamy Chicken &amp; Chicken Shreds Treat For Cat - 40 gm Packs - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
            <div class="hmn_non_veg"></div>
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/sheba-melty-spoons-creamy-chicken-chicken-shreds-cat-treat">Sheba</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/sheba-melty-spoons-creamy-chicken-chicken-shreds-cat-treat">
              <p>Sheba Melty Spoons Creamy Chicken &amp; Ch...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7971210166334">
  
    <span class="hw_productPrice" content="">
      
      ₹199
    </span>
  
</div>



  <div class="persolised_btn">
    <a href="/products/sheba-melty-spoons-creamy-chicken-chicken-shreds-cat-treat" class="hw_btn_ad clsVartAddToCart">View</a>
  </div>
  

</div>

                    </div>
					  
                  
				   
                     
				     
                    

                </div>

                      <div class="hw_swiper_pagin">
                        <div class="slide_bullets">
                          <div class="hw_show_progressbar">
                          <div class="swiper-pagination"></div>
                          </div>
                          <div class="hw_swiper_arrow hw_show_arrow">
                              <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                          </div>
                        </div>  
</div>
            </div>
            
          </div>
    
  <div class="WonderingWhatYourCatWants_4" style="display:none">
			<div class="swiper hw_lft_padding" id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV">


                <div class="bb_cardfull swiper-wrapper">
				    
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-purrfect-perch-bed-cat-puppy-red-pink">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/7_5_copy_75cddb5c-b434-4e43-a34b-1dba9f2cb9dd.jpg?v=1774520138">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/7_5_copy_75cddb5c-b434-4e43-a34b-1dba9f2cb9dd.jpg?v=1774520138&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Purrfect Perch Bed For Cat &amp; Puppy - Red and Pink - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-purrfect-perch-bed-cat-puppy-red-pink">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-purrfect-perch-bed-cat-puppy-red-pink">
              <p>HPC Purrfect Perch Bed For Cat &amp; Pupp...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8052519600190">
  
    <span class="hw_productPrice" content="">
      
      ₹1,849
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8052519600190" value="42636067602494">
                  <div class="product-form__buttonss clsNewbtnsBox_8052519600190">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-purrfect-perch-bed-cat-puppy-red-pink" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8052519600190"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-nature-nap-basket-bed-with-block-printed-cushion-for-cat-multicolor">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_8811copy.jpg?v=1762415000">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_8811copy.jpg?v=1762415000&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Nature Nap Basket Bed With Block Printed Cushion For Cat - Multicolor - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-nature-nap-basket-bed-with-block-printed-cushion-for-cat-multicolor">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-nature-nap-basket-bed-with-block-printed-cushion-for-cat-multicolor">
              <p>HPC Nature Nap Basket Bed With Block Prin...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7947043110974">
  
    <span class="hw_productPrice" content="">
      
      ₹3,999
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7947043110974" value="42214706315326">
                  <div class="product-form__buttonss clsNewbtnsBox_7947043110974">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-nature-nap-basket-bed-with-block-printed-cushion-for-cat-multicolor" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7947043110974"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-snuggle-sphere-donut-bed-brown">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_3496_810e23b5-5255-49db-8bca-242f14fa028b.jpg?v=1757402712">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_3496_810e23b5-5255-49db-8bca-242f14fa028b.jpg?v=1757402712&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Snuggle Sphere Donut Bed For Dog &amp; Cat - Brown - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
          <p>4.67</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-snuggle-sphere-donut-bed-brown">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-snuggle-sphere-donut-bed-brown">
              <p>HPC Snuggle Sphere Donut Bed For Dog &amp;...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7693151076414">
  
   
      <span class="hw_productPrice" content="">
      ₹2,099.30</span>
    <div class="hw_withdis">
    <span class="hw_compare_price" content="">₹2,999</span>
    <span class="hw_offs">
      (30%)</span>
    </div>
  
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7693151076414" value="41368643305534">
                  <div class="product-form__buttonss clsNewbtnsBox_7693151076414">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-snuggle-sphere-donut-bed-brown" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7693151076414"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-feline-rest-chair-with-cushion-cat-brown">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_080211_d64da03d-6fa2-4c82-bc5c-29cb0d50bb77.png?v=1777621823">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_080211_d64da03d-6fa2-4c82-bc5c-29cb0d50bb77.png?v=1777621823&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Feline Rest Chair With Cushion For Cat - Brown">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-feline-rest-chair-with-cushion-cat-brown">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-feline-rest-chair-with-cushion-cat-brown">
              <p>HPC Feline Rest Chair With Cushion For Ca...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8055763828798">
  
    <span class="hw_productPrice" content="">
      
      ₹4,999
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8055763828798" value="42661497176126">
                  <div class="product-form__buttonss clsNewbtnsBox_8055763828798">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-feline-rest-chair-with-cushion-cat-brown" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8055763828798"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-purrfect-perch-bed-cat-puppy-blue">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/8_2_copy_41812342-afd0-42b2-ba66-e2b59191ba25.jpg?v=1774520205">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/8_2_copy_41812342-afd0-42b2-ba66-e2b59191ba25.jpg?v=1774520205&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Purrfect Perch Bed For Cat &amp; Puppy - Blue - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-purrfect-perch-bed-cat-puppy-blue">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-purrfect-perch-bed-cat-puppy-blue">
              <p>HPC Purrfect Perch Bed For Cat &amp; Pupp...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8052526514238">
  
    <span class="hw_productPrice" content="">
      
      ₹1,849
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8052526514238" value="42636128550974">
                  <div class="product-form__buttonss clsNewbtnsBox_8052526514238">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-purrfect-perch-bed-cat-puppy-blue" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8052526514238"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-purrfect-snuggle-elevated-cat-bed-with-cushion-brown">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_074757_d289664d-c0f3-4821-944f-a7b292f8eb1a.png?v=1777621984">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_074757_d289664d-c0f3-4821-944f-a7b292f8eb1a.png?v=1777621984&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Purrfect Snuggle Elevated Bed With Cushion For Cat - Brown">
          </picture><div class="hw_product_review">
         
          <p>5.0</p>
        
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-purrfect-snuggle-elevated-cat-bed-with-cushion-brown">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-purrfect-snuggle-elevated-cat-bed-with-cushion-brown">
              <p>HPC Purrfect Snuggle Elevated Bed With Cu...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8055765139518">
  
    <span class="hw_productPrice" content="">
      
      ₹5,499
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8055765139518" value="42661509300286">
                  <div class="product-form__buttonss clsNewbtnsBox_8055765139518">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-purrfect-snuggle-elevated-cat-bed-with-cushion-brown" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8055765139518"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-snuggle-bloom-multicolor-tent-bed-for-cat">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_5827_b5cfacfa-e957-401c-95e0-92bd2ffa2f7d.jpg?v=1764161615">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_5827_b5cfacfa-e957-401c-95e0-92bd2ffa2f7d.jpg?v=1764161615&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Snuggle Bloom Tent Bed For Cat - Multicolor - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-snuggle-bloom-multicolor-tent-bed-for-cat">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-snuggle-bloom-multicolor-tent-bed-for-cat">
              <p>HPC Snuggle Bloom Tent Bed For Cat - Mult...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7914132471870">
  
    <span class="hw_productPrice" content="">
      
      ₹3,499
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7914132471870" value="42131001212990">
                  <div class="product-form__buttonss clsNewbtnsBox_7914132471870">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-snuggle-bloom-multicolor-tent-bed-for-cat" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7914132471870"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-furry-bliss-cuddle-bed-for-cat-puppy-multicolor">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/DSC_0175.jpg?v=1757402743">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/DSC_0175.jpg?v=1757402743&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Furry Bliss Cuddle Bed For Cat &amp; Puppy - Multicolor - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-furry-bliss-cuddle-bed-for-cat-puppy-multicolor">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-furry-bliss-cuddle-bed-for-cat-puppy-multicolor">
              <p>HPC Furry Bliss Cuddle Bed For Cat &amp; ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7691183521854">
  
    <span class="hw_productPrice" content="">
      
      ₹1,849
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7691183521854" value="41359311274046">
                  <div class="product-form__buttonss clsNewbtnsBox_7691183521854">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-furry-bliss-cuddle-bed-for-cat-puppy-multicolor" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7691183521854"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-snuggle-paws-cat-rest-chair-with-cushion-ecru">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_080234_889b2b72-90c6-4475-88b8-aabd1554215f.png?v=1777622108">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/hf_20260430_080234_889b2b72-90c6-4475-88b8-aabd1554215f.png?v=1777622108&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Snuggle Paws Rest Chair With Cushion For Cat - Ecru">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-snuggle-paws-cat-rest-chair-with-cushion-ecru">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-snuggle-paws-cat-rest-chair-with-cushion-ecru">
              <p>HPC Snuggle Paws Rest Chair With Cushion ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_8055801249854">
  
    <span class="hw_productPrice" content="">
      
      ₹5,999
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_8055801249854" value="42661784682558">
                  <div class="product-form__buttonss clsNewbtnsBox_8055801249854">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-snuggle-paws-cat-rest-chair-with-cushion-ecru" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="8055801249854"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
               
                  
                    <div class="bb_blgcard swiper-slide">
                             <link href="//headsupfortails.com/cdn/shop/t/937/assets/home-cardbtn-css.css?v=98074652775474252141782735767" rel="stylesheet" type="text/css" media="all">
<div class="hw_deal_single">
  <div class="hw_product_box">
    <a href="/products/hpc-furry-bliss-cuddle-bed-white">
      <div class="hw_product_box_img">
          <div class="hw_sales_label">
          
        </div><picture class="hpclazy">
            <source data-srcset="//headsupfortails.com/cdn/shop/files/1_3_1.jpg?v=1757402745">
            <img data-srcset="//headsupfortails.com/cdn/shop/files/1_3_1.jpg?v=1757402745&amp;width=533" src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/pro-card.webp?v=1742365126" alt="HPC Furry Bliss Cuddle Bed For Cat &amp; Puppy - White - Hyderabad Persian Cats">
          </picture><div class="hw_product_review">
         
        </div>
     <div class="hmn_veg_nonveg">
          
        </div>
      
      </div>
    </a>

 
    <div class="hw_proddesc">
      <div class="hw_prod_inner">
        <div class="hw_proddesc_inner">
          <div class="hw_product_brand">
         
            <a href="/products/hpc-furry-bliss-cuddle-bed-white">Hyderabad Persian Cats</a>
          </div>
          <div class="hw_protitle">
            <a href="/products/hpc-furry-bliss-cuddle-bed-white">
              <p>HPC Furry Bliss Cuddle Bed For Cat &amp; ...</p>
            </a>
          </div>
        
       </div>
 
        </div>
     
    </div>
  </div>
</div>
<div class="hw_card_btnprice">

  
		  <div class="hw_fullprice sdp_price_7691181588542">
  
    <span class="hw_productPrice" content="">
      
      ₹2,299
    </span>
  
</div>


 
  <product-form class="product-forma test2"><form method="post" action="/cart/add" accept-charset="UTF-8" class="form no_bold_options" enctype="multipart/form-data" novalidate="novalidate" data-type="add-to-cart-form"><input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="id" id="DYN_VaraintId_7691181588542" value="41359305375806">
                  <div class="product-form__buttonss clsNewbtnsBox_7691181588542">


                     
                    
                    
                    <span class="CLS_GAdata" data-coptions="1" data-chandle="hpc-furry-bliss-cuddle-bed-white" data-cid="" data-ctitle="" data-cqty="1"></span>
                    


                    
                    
                    <button type="submit" name="add" class="product-form__submit button button--full-width button--primary clsVartAddToCart">
                      <span>
                       Add
                      </span>
                      <div class="loading-overlay__spinner hidden">
                        <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                          <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                        </svg>
                      </div>
                    </button>
                    
                  </div><input type="hidden" name="product-id" value="7691181588542"><input type="hidden" name="section-id" value="template--18887457767486__hw_home_product_tab_6Ya7WV"></form></product-form>
  

</div>

                    </div>
					  
                  
				   
                    

                </div>
                 <div class="hw_swiper_pagin">
                        <div class="slide_bullets">
                          <div class="hw_show_progressbar">
                          <div class="swiper-pagination"></div>
                          </div>
                          <div class="hw_swiper_arrow hw_show_arrow">
                              <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                          </div>
                        </div>      
            </div>

            </div>
            
          </div>


            <div class="WonderingWhatYourCatWants_5" style="display:none">
			<div class="swiper hw_lft_padding" id="shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV">


                <div class="bb_cardfull swiper-wrapper">
				    
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                     
				     
                    

                </div>
                 <div class="hw_swiper_pagin">
                        <div class="slide_bullets">
                          <div class="hw_show_progressbar">
                          <div class="swiper-pagination"></div>
                          </div>
                          <div class="hw_swiper_arrow hw_show_arrow">
                              <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                          </div>
                        </div>      
            </div>

            </div>
            
          </div>

        </div>
            </div>

    </section>
    <script>
    var swiper = new Swiper("#shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV", {
       slidesPerView: 'auto',
    spaceBetween: 0,
      a11y: false,
    initialSlide: 0,
      pagination: {
        el: '#shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-pagination',
          type: "progressbar",
      },
       navigation: {
        nextEl: '#shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-button-next',
        prevEl: '#shopify-section-template--18887457767486__hw_home_product_tab_6Ya7WV .swiper-button-prev',
      },
    });
  </script>
    <script>

  \$(document).ready(function(){
    \$('.bb_cartdouter .bb_cardfull_training').hide();
    \$('.bb_cartdouter .bb_cardfull_training:first-child').show();
  \$('.bb_cartdouter .mySwiper:first-child').show();
  
  \$('.bb_tabs a').bind('click', function(e) {
    e.preventDefault();
    \$this = \$(this);
    \$tabs = \$this.parent().parent().next();
    \$target = \$(\$(this).attr('href')); 
    \$this.parent().siblings().children().removeClass('tab_active');
    \$target.siblings().css("display", "none")
      \$this.parent().children().addClass('tab_active');
      \$target.fadeIn("fast");
   
  });
  \$('.bb_tabs ul li:first-child a').trigger('click');
});

    </script>
   
		
      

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

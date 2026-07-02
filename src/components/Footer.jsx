import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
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
    const footerEl = document.getElementById('extracted-footer');
    if (footerEl) {
      footerEl.addEventListener('click', handleClick);
      return () => footerEl.removeEventListener('click', handleClick);
    }
  }, [navigate]);

  return (
    <div id="extracted-footer" dangerouslySetInnerHTML={{ __html: `<style>
.subscription_popup{
   	width:100%;
    background-color:rgba(0,0,0,.5);
    box-shadow: 0 4px 13px rgba(0,0,0,.4);
    position: fixed;
    height:100%;
    z-index: 9999;
    border-radius: 10px;
    padding: 24px 0px;
    top:0px;
    left:0px;
    display:none;  
   
  }
  .subscription_content{max-width:500px; margin:auto;background:#fff;position:relative;
  top:30%;}
  .subscription_content h3{background:#F4F4F4;margin:0px; padding:15px; font-size:20px;}
  .subscription_content .contentbody{width:100%;display:inline-block;position:relative;
  padding:0px 20px; max-height: 400px;
    overflow-y: auto;}
  .subscription_content .contentbody .content_row{width:100%;padding:20px;display:inline-block;}
  .subscription_content .contentbody .content_row .invelopiconcss{ width:100%; text-align:center; }
  .subscription_content .contentbody .content_row .invelopiconcss span{width:30px;}
  .subscription_content .contentbody .content_row .invelopiconcss span svg{width:30px;}
   .subscription_content .contentbody .content_row .subscriptionmessage{width:100%; text-align:center;
   margin-bottom:30px;}
  .subscription_content .contentbody .content_row .subscriptionmessage span{
  background-color: #25a799; padding:6px;text-align:center; color:#ffffff; font-size:16px;
    width:100%;display:inline-block;
  
  }
   .subscription_content .contentbody .content_row .continueshopping{width:100%; text-align:center;
  }
  .subscription_content .contentbody .content_row .continueshopping a{border: 1px #141414 solid;
    color:#141414;font-size: 16px;padding: 5px 10px;text-transform: uppercase;
    font-weight: bold;}
  .subscription_content .contentbody .content_row .continueshopping a:hover{
  color:#ffffff; background:#141414;}
  
  
  
  
#closemodalsubconf {position:absolute;top:15px;right:15px; z-index:1; cursor:pointer;}
  #closemodalsubconf a{color:#141414;}
#closemodalsubconf svg{width:14px;}
/* #closemodaladdress:before {
  content: "✖";
 border: 1px solid gray;background-color: #eee;padding: 3px 10px;cursor: pointer;border-radius: 5px;}
  */
  .subscription_popup::after{
   content: "";
    width: 0;
    height: 0;
    border-top: 20px solid transparent;
    border-bottom: 20px solid transparent;
    border-right: 20px solid #fff;
    right: 0px;
    position: absolute;
    bottom: -15px;
  }
 
  .address_fixed{
   overflow:hidden !important; 
  }
  @media(max-width:766px){
   .subscription_content {max-width: 75%;top:10%;} 
  }
</style><div class="subscription_popup" data-modal="forclose" id="subscription_popup">
   <div class="subscription_content">
     <span id="closemodalsubconf"><a href="/"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" role="presentation" class="icon icon-close" fill="none" viewBox="0 0 18 17">
  <path d="M.865 15.978a.5.5 0 00.707.707l7.433-7.431 7.579 7.282a.501.501 0 00.846-.37.5.5 0 00-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 10-.707-.708L8.991 7.853 1.413.573a.5.5 0 10-.693.72l7.563 7.268-7.418 7.417z" fill="currentColor">
</path></svg>
</a></span>
   <div class="contentbody">
   <div class="content_row">
     <p class="invelopiconcss"><span><svg aria-hidden="true" focusable="false" role="presentation" class="icon icon-theme-153" viewBox="0 0 24 24"><path d="M22.072 4.807c.013.026.02.049.02.068v.068c.013.026.02.046.02.059v13.75c0 .17-.062.316-.186.439a.601.601 0 0 1-.439.186H2.736a.598.598 0 0 1-.439-.186.598.598 0 0 1-.186-.439V5.002c0-.013.006-.032.02-.059v-.068c0-.019.006-.042.02-.068a.125.125 0 0 0 .029-.049.444.444 0 0 1 .029-.068.145.145 0 0 0 .02-.059c.013 0 .022-.003.029-.01a.04.04 0 0 0 .01-.029l.038-.039a.214.214 0 0 1 .059-.039l.039-.039c.013-.013.032-.02.059-.02a.125.125 0 0 1 .049-.029.184.184 0 0 1 .049-.01c.026-.013.049-.02.068-.02s.042-.006.068-.02H21.525c.026.014.049.02.068.02s.042.007.068.02c.013 0 .029.004.049.01.02.007.036.017.049.029.026 0 .045.007.059.02l.039.039a.286.286 0 0 1 .059.039l.039.039c0 .014.003.023.01.029.006.007.016.01.029.01 0 .014.006.033.02.059a.587.587 0 0 0 .039.068.102.102 0 0 1 .019.049zm-1.211 13.32V6.232l-8.379 6.152a.57.57 0 0 1-.176.088.659.659 0 0 1-.566-.088L3.361 6.232v11.895h17.5zM4.65 5.627l7.461 5.469 7.461-5.469H4.65z"></path></svg></span></p>
     <p class="subscriptionmessage"><span>Thanks for subscribing!</span></p>
     <p class="continueshopping"><a href="/">Continue Shopping</a></p>
     
   </div>
  </div>
   </div>
</div><script>
  let modalopenbtn = document.querySelector("#subscription_confirm_modal");
  let modalclosebtn = document.querySelector("#closemodalsubconf");
  let modalclosebtn1 = document.querySelector(".subscription_popup");
  modalclosebtn.addEventListener("click", (event)=>{
  document.querySelector(".subscription_popup").style.display = "none";
  });
  modalclosebtn1.addEventListener("click", (event)=>{
    let eventname =  event.target.getAttribute('data-modal');
    if(eventname == "forclose"){
       document.querySelector(".subscription_popup").style.display = "none";
    }
  });
  
 
 
  

  
 
</script><div id="shopify-section-footer" class="shopify-section">

<link href="//headsupfortails.com/cdn/shop/t/937/assets/footerCss-2025.css?v=148123685622458139211782735767" rel="stylesheet" type="text/css" media="all">
<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-newsletter.css?v=103472482056003053551782735767" media="print" onload="this.media='all'">
<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-list-menu.css?v=151968516119678728991782735767" media="print" onload="this.media='all'">

<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-list-social.css?v=45975786701550071831782735767" media="print" onload="this.media='all'">
<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-rte.css?v=69919436638515329781782735767" media="print" onload="this.media='all'">
<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/disclosure.css?v=646595190999601341782735767" media="print" onload="this.media='all'">

<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-newsletter.css?v=103472482056003053551782735767" rel="stylesheet" type="text/css" media="all"></noscript>
<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-list-menu.css?v=151968516119678728991782735767" rel="stylesheet" type="text/css" media="all"></noscript>

<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-list-social.css?v=45975786701550071831782735767" rel="stylesheet" type="text/css" media="all"></noscript>
<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-rte.css?v=69919436638515329781782735767" rel="stylesheet" type="text/css" media="all"></noscript>
<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/disclosure.css?v=646595190999601341782735767" rel="stylesheet" type="text/css" media="all"></noscript>


  <footer class="ft_footer">


        <div class="ft_container">

            <div class="ft_footer_top">
                <p>Our Vision 🧡</p>
                <p>For every home to experience<br>
                    the joys of raising <span>pets as family…</span></p>

            </div>
        </div>


        <div class="ft_about">
            <div class="ft_container">
                <div class="ft_about_flex">
                    <div class="ft_about_one">
                        <a href="https://headsupfortails.com/collections/hpc-innovates">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/01_a075233e-488d-4600-8757-827ed63b96d7.svg?v=1751361169" alt="By creating innovative products services">
                                <div class="ft_about_text">
                            <p>By creating innovative products &amp; services</p>
                            <p class="ft_about_link">Explore HPC Innovations</p>
                            </div>
                        </a>
                    </div>

                     <div class="ft_about_one">
                        <a href="https://instagram.com/headsupfortails" target="_blank">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/02_e814a799-e9a6-48e5-8a11-32806eadac7e.svg?v=1751361169" alt="HPCInsta">
                                <div class="ft_about_text">
                            <p>By becoming your pet-parenting partners</p>
                            <p class="ft_about_link">Follow us on instagram</p>
                            </div>
                        </a>
                    </div>

                     <div class="ft_about_one">
                        <a href="https://foundation.headsupfortails.com/pages/initiative" target="_blank">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/03_f237273e-9f18-4fd0-a5e0-74d9b4221ac5.svg?v=1751361169" alt="Foundation">
                                <div class="ft_about_text">
                            <p>By building the foundation for a kinder world</p>
                            <p class="ft_about_link">View HPC Foundation Initiatives</p>
                            </div>
                        </a>
                    </div>

                     <div class="ft_about_one">
                        <a href="https://headsupfortails.com/pages/feed-a-dog-in-need">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/04_a4331070-e803-4e4c-99df-8bac944826fa.svg?v=1751361169" alt="FADIN">
                                <div class="ft_about_text">
                            <p>By helping animals in need with every order</p>
                            <p class="ft_about_link">Feed A Dog In Need</p>
                            </div>
                        </a>
                    </div>
                     <div class="ft_about_one">
                        <a href="https://foundation.headsupfortails.com/pages/tribe" target="_blank">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/05_12647a03-9359-4097-9777-76e3316cb24b.svg?v=1751361169" alt="Hpc tribe">
                                <div class="ft_about_text">
                            <p>By fostering a community for animal enthusiasts</p>
                            <p class="ft_about_link">Join HPC Tribe</p>
                            </div>
                        </a>
                    </div>

                    
                </div>
            </div>
        </div>



        <div class="ft_brandyear">
            <div class="ft_container">
                <div class="ft_brandyear_inner">
                    <div class="ft_brand_logo">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/brand_of_the_year.png?v=1751361323" alt="HPC Brand of the year">
                    </div>
                    <div class="ft_brand_desc">
                        <p>We’re truly honoured to announce that HPC has been crowned with World Branding Award: Brand Of The Year for an
                           unprecedented fifth year in a row, and World Branding Award: Treats Of The Year. Thank you for returning our love
                            for pets with more love, trust, and support.</p>
                    </div>
                    <div class="ft_brand_logo">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/brand_of_the_year.png?v=1751361323" alt="HPC Brand of the year">
                    </div>
                </div>

            </div>

        </div>


        <div class="ft_menu_section">
            <div class="ft_container">
                <div class="ft_menu_flex"><div class="ft_menu_one">
                    
                        <div class="ft_menu_head">
                            <p>Shop by Pet</p>
                        </div>

                        <div class="ft_menu_list">
                          <ul><li>
                                    <a href="https://headsupfortails.com/collections/dog-products">
                                        Dogs
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/cat-products">
                                        Cats
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/puppy-essentials">
                                        Puppies
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/all-things-kitten">
                                        Kittens
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/birds-small-animals-products">
                                        Small Animals
                                    </a>
                                </li></ul>
                        </div>
                    </div><div class="ft_menu_one">
                    
                        <div class="ft_menu_head">
                            <p>Customer Care</p>
                        </div>

                        <div class="ft_menu_list">
                          <ul><li>
                                    <a href="https://headsupfortails.clickpost.ai/">
                                        Track Your Order
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/faqs">
                                        Contact Us
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/return-exchange-and-cancellation-policy">
                                        Return &amp; Exchange Policy
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/shipping-policy-and-delivery-policy">
                                        Shipping &amp; Delivery Policy
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/privacy-policy">
                                        Privacy Policy
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/terms-of-use">
                                        Terms Of Use
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/become-a-heads-up-for-tails-franchise">
                                        HPC Franchise
                                    </a>
                                </li><li>
                                    <a href="https://hpc.sg/">
                                        HPC Singapore
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/rationalisation-of-tax-rates-gst-2-0-reforms">
                                        GST 2.0 Reforms<span>New</span>
                                    </a>
                                </li></ul>
                        </div>
                    </div><div class="ft_menu_one">
                    
                        <div class="ft_menu_head">
                            <p>House of HPC</p>
                        </div>

                        <div class="ft_menu_list">
                          <ul><li>
                                    <a href="https://headsupfortails.com/pages/saras">
                                        Sara’s
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/saras-treat">
                                        Sara’s Treats
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/meowsi">
                                        Meowsi<span>NEW LAUNCH</span>
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/hearty-dog-food">
                                        Hearty
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/collections/dash-dog">
                                        Dashdog
                                    </a>
                                </li></ul>
                        </div>
                    </div><div class="ft_menu_one">
                    
                        <div class="ft_menu_head">
                            <p>The World of HPC</p>
                        </div>

                        <div class="ft_menu_list">
                          <ul><li>
                                    <a href="https://headsupfortails.com/pages/about-us">
                                        About Us
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/careers">
                                        Careers<span>WE ARE HIRING</span>
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/awards">
                                        Awards
                                    </a>
                                </li><li>
                                    <a href="https://stores.headsupfortails.com/">
                                        Store Locator
                                    </a>
                                </li><li>
                                    <a href="http://onelink.to/hpc">
                                        HPC App
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/pet-spa">
                                        HPC Spa<span>NEW</span>
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/birthday-club">
                                        Birthday Club🎁
                                    </a>
                                </li><li>
                                    <a href="https://foundation.headsupfortails.com/">
                                        HPC Foundation
                                    </a>
                                </li><li>
                                    <a href="/pages/customer-love">
                                        Customer Love🧡
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/hpc-community">
                                        Community
                                    </a>
                                </li><li>
                                    <a href="https://headsupfortails.com/pages/learn-with-hpc">
                                        HPC Blog
                                    </a>
                                </li></ul>
                        </div>
                    </div>
             

                    <div class="ft_newsletter">
                        <div class="ft_menu_head">
                            <p>Join the HPC Family</p>
                        </div>

                        <div class="ft_newsletter_inner">
                            <p>Subscribe to our newsletter for pet care tips, new arrivals, exclusive offers, and more!
                            </p>

                            <div class="ft_newsletter_form">
                                <form method="post" action="/contact#contact_form" accept-charset="UTF-8" novalidate="novalidate"><input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓">
                                   <input type="hidden" name="contact[tags]" value="newsletter">
                       <input type="email" name="contact[email]" class="hpc_subs_email " placeholder="Your Email Address" required="required">
                       <input type="submit" class="btn px-lg-20 hpc_subs_btn" name="commit" value="Subscribe"></form>
                        <p id="hpc_subs_error"></p>
                      <p> </p> 
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>



        <div class="ft_usp_section">

            <div class="ft_usp_inner">
              
                <div class="ft_usp_one">
                  
            
                    <p class="ft_usp_heading">Free Shipping</p>
                    <p class="ft_usp_subheading">On all orders above ₹999</p>

                </div>

                <div class="ft_usp_one">
                     
            
                      <p class="ft_usp_heading">Free Returns</p>
                    <p class="ft_usp_subheading">Within 7 days (T&amp;Cs Apply)</p>

                </div>

                <div class="ft_usp_one">
                   
            
                    <p class="ft_usp_heading">BEST DEALS</p>
                    <p class="ft_usp_subheading">On pet care products</p>

                </div>

                <div class="ft_usp_one">
                   
            
                    <p class="ft_usp_heading">CUSTOMER CARE</p>
                    <p class="ft_usp_subheading">Mon-Sat, 9AM-9PM</p>

                </div>
            </div>
        </div>



        <div class="ft_footer_bottom">
            <div class="ft_container">
                <div class="ft_popuplar_search">
                    <div class="ft_btm_heading">
                        <p>Popular Searches</p>
                    </div>

                    <div class="ft_btm_list">
                        <ul><li>
                          <a href="https://headsupfortails.com/collections/collars-leashes-harnesses">
                            Collars, Leashes &amp; Harnesses
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-food">
                            Dog Food
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/hpc-treats-biscuits">
                            Treats, Biscuits and Chews
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/royal-canin-dog-food-cat-food">
                            Royal Canin
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-name-tags">
                            Name Tags
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/harnesses">
                            Harnesses
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-beds">
                            Beds
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-toys">
                            Dog Toys
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/offers">
                            HPC Offers
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-clothing">
                            Dog Clothes
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/royal-canin-dog-food">
                            Royal Canin Dog Food
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-accessories">
                            Dog Accessories
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dry-dog-food">
                            Dry Dog Food
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/collars-leashes">
                            Collars and Leashes
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/cats">
                            Cat Products
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-grooming">
                            Dog Grooming
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-bedding">
                            Dog Bedding
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-bowls">
                            Dog Bowls
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-t-shirts-and-shirts">
                            Dog T-shirts &amp; Shirts
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/personalised-dog-collars">
                            Personalised Collars
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/collars">
                            Dog Collars
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/chew-toys">
                            Chew Toys
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-bandanas">
                            Dog Bandanas
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-products">
                            Dog Products
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/pedigree">
                            Pedigree
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/farmina-dog-food-cat-food">
                            Farmina
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-special-occasion-wear">
                            Dog Party Wear
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/cat-food">
                            Cat Food
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/cat-litter-accessories">
                            Cat Litter &amp; Accessories
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/puppy-food">
                            Puppy Food
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-shoes-socks">
                            Dog Shoes &amp; Socks
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-brushes-combs">
                            Dog Brushes &amp; Combs
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/interactive-toys">
                            Interactive Toys
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/furniture-scratchers">
                            Furniture &amp; Scratchers
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/cat-toys">
                            Cat Toys
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-shampoos-conditioners">
                            Shampoos &amp; Conditioners
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-bow-ties">
                            Bow Ties
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-crates-kennels-carriers">
                            Crates &amp; Carriers
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/pet-mats">
                            Pet Mats
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-treats">
                            Dog Treats
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/cat-treats">
                            Cat Treats
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-shampoo">
                            Tick Shampoo For Dogs
                          </a>
                        </li>
                          <li>
                          <a href="https://stores.headsupfortails.com/">
                            Pet store near me
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/pet-spa">
                            Pet Spa Near me
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/dog-special-occasion-wear">
                            Dog Kurta
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/sherwani-for-dogs">
                            Dog Sherwani
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/deworming-products">
                            Deworming Products
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/collections/christmas-gifts-for-pets">
                            Christmas Gifts
                          </a>
                        </li>
                          
                         

                        </ul>
                    </div>
                </div>


                <div class="ft_shop_breed">
                    <div class="ft_btm_heading">
                        <p>Shop by Breed</p>
                    </div>
                    <div class="ft_btm_list">
                        <ul><li>
                          <a href="https://headsupfortails.com/pages/german-shepherd">
                            German Shepherd
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/shih-tzus">
                            Shih Tzu
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/labradors">
                            Labrador Retriever
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/beagles">
                            Beagle
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/huskies">
                            Husky
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/golden-retriever">
                            Golden Retriever
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/pugs">
                            Pug
                          </a>
                        </li>
                          <li>
                          <a href="https://headsupfortails.com/pages/indies">
                            Indies 
                          </a>
                        </li>
                          
                         

                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="ft_address_section">

            <div class="ft_container">
                <div class="ft_address_inner">
                    <div class="ftaddress_one">
                        <div class="ft_address_head">
                            <p>Head Office Address</p>
                        </div>

                        <p>Earth Paws Private Limited,
                            First Floor, Plot No. 34, Institutional Area, Sector-32,
                            Gurugram, Haryana-122001</p>
                    </div>

                    <div class="ftaddress_one">
                        <div class="ft_address_head">
                            <p>Download the HPC App</p>
                        </div>

                     <div class="ft_downloadapp">
                        <a href="https://apps.apple.com/in/app/heads-up-for-tails/id1643657088" target="_blank">
                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/App_store.svg?v=1751341845" alt="Download app from App Store"></a>
                        <a href="https://play.google.com/store/apps/details?id=com.hpc.app" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Google_play_1.png?v=1751361546" alt="Download app from Play Store"></a>
                     </div>
                    </div>

                    <div class="ftaddress_one">
                        <div class="ft_address_head">
                            <p>Follow us on</p>
                        </div>

                        <div class="ft_social_icons"><ul class="ft_social_list" role="list"><li class="ft_list-social__item">
                <a href="https://instagram.com/headsupfortails" target="_blank"><svg aria-hidden="true" focusable="false" role="presentation" class="icon icon-instagram" viewBox="0 0 18 18">
  <path fill="currentColor" d="M8.77 1.58c2.34 0 2.62.01 3.54.05.86.04 1.32.18 1.63.3.41.17.7.35 1.01.66.3.3.5.6.65 1 .12.32.27.78.3 1.64.05.92.06 1.2.06 3.54s-.01 2.62-.05 3.54a4.79 4.79 0 01-.3 1.63c-.17.41-.35.7-.66 1.01-.3.3-.6.5-1.01.66-.31.12-.77.26-1.63.3-.92.04-1.2.05-3.54.05s-2.62 0-3.55-.05a4.79 4.79 0 01-1.62-.3c-.42-.16-.7-.35-1.01-.66-.31-.3-.5-.6-.66-1a4.87 4.87 0 01-.3-1.64c-.04-.92-.05-1.2-.05-3.54s0-2.62.05-3.54c.04-.86.18-1.32.3-1.63.16-.41.35-.7.66-1.01.3-.3.6-.5 1-.65.32-.12.78-.27 1.63-.3.93-.05 1.2-.06 3.55-.06zm0-1.58C6.39 0 6.09.01 5.15.05c-.93.04-1.57.2-2.13.4-.57.23-1.06.54-1.55 1.02C1 1.96.7 2.45.46 3.02c-.22.56-.37 1.2-.4 2.13C0 6.1 0 6.4 0 8.77s.01 2.68.05 3.61c.04.94.2 1.57.4 2.13.23.58.54 1.07 1.02 1.56.49.48.98.78 1.55 1.01.56.22 1.2.37 2.13.4.94.05 1.24.06 3.62.06 2.39 0 2.68-.01 3.62-.05.93-.04 1.57-.2 2.13-.41a4.27 4.27 0 001.55-1.01c.49-.49.79-.98 1.01-1.56.22-.55.37-1.19.41-2.13.04-.93.05-1.23.05-3.61 0-2.39 0-2.68-.05-3.62a6.47 6.47 0 00-.4-2.13 4.27 4.27 0 00-1.02-1.55A4.35 4.35 0 0014.52.46a6.43 6.43 0 00-2.13-.41A69 69 0 008.77 0z"></path>
  <path fill="currentColor" d="M8.8 4a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 7.43a2.92 2.92 0 110-5.85 2.92 2.92 0 010 5.85zM13.43 5a1.05 1.05 0 100-2.1 1.05 1.05 0 000 2.1z">
</path></svg>
<span class="visually-hidden">Instagram</span>
                </a>
              </li><li class="ft_list-social__item">
                <a href="https://www.youtube.com/c/HeadsUpForTailsOfficial" target="_blank"><svg aria-hidden="true" focusable="false" role="presentation" class="icon icon-youtube" viewBox="0 0 100 70">
  <path d="M98 11c2 7.7 2 24 2 24s0 16.3-2 24a12.5 12.5 0 01-9 9c-7.7 2-39 2-39 2s-31.3 0-39-2a12.5 12.5 0 01-9-9c-2-7.7-2-24-2-24s0-16.3 2-24c1.2-4.4 4.6-7.8 9-9 7.7-2 39-2 39-2s31.3 0 39 2c4.4 1.2 7.8 4.6 9 9zM40 50l26-15-26-15v30z" fill="currentColor">
</path></svg>
<span class="visually-hidden">YouTube</span>
                </a>
              </li><li class="ft_list-social__item">
                <a href="https://in.linkedin.com/company/heads-up-for-tails" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M6.96191 20H3.4541V9.13086H6.96191V20ZM16.5479 9.02637C19.0411 9.02646 20.9999 10.5898 21 13.9561V20H17.0215V14.375C17.0214 12.903 16.3994 11.8985 15.0312 11.8984C13.9849 11.8984 13.4029 12.576 13.1318 13.2295C13.0302 13.4641 13.0459 13.7914 13.0459 14.1182V20H9.10449C9.1045 19.9978 9.15528 10.0367 9.10449 9.13086H13.0459V10.8369C13.2787 10.0911 14.5381 9.02637 16.5479 9.02637ZM5.14355 4C6.4375 4.00019 7.23325 4.81139 7.25879 5.88379C7.25879 6.9369 6.4376 7.77133 5.11914 7.77148H5.09375C3.82376 7.77148 3 6.93993 3 5.88672C3.00024 4.81324 3.84835 4 5.14355 4Z" fill="white"></path>
</svg><span class="visually-hidden">Translation missing: en.general.social.links.linkedin</span>
                </a>
              </li><li class="ft_list-social__item">
                <a href="https://facebook.com/headsupfortails" target="_blank"><svg aria-hidden="true" focusable="false" role="presentation" class="icon icon-facebook" viewBox="0 0 18 18">
  <path fill="currentColor" d="M16.42.61c.27 0 .5.1.69.28.19.2.28.42.28.7v15.44c0 .27-.1.5-.28.69a.94.94 0 01-.7.28h-4.39v-6.7h2.25l.31-2.65h-2.56v-1.7c0-.4.1-.72.28-.93.18-.2.5-.32 1-.32h1.37V3.35c-.6-.06-1.27-.1-2.01-.1-1.01 0-1.83.3-2.45.9-.62.6-.93 1.44-.93 2.53v1.97H7.04v2.65h2.24V18H.98c-.28 0-.5-.1-.7-.28a.94.94 0 01-.28-.7V1.59c0-.27.1-.5.28-.69a.94.94 0 01.7-.28h15.44z">
</path></svg>
<span class="visually-hidden">Facebook</span>
                </a>
              </li></ul></div>
                    </div>
                </div>
            </div>
        </div>






        <div class="ft_footer_copyright">
            <div class="ft_container">
                <p>© 2025, Earth Paws Private Limited. All Rights Reserved.</p>
            </div>
        </div>



   

    
           <div class="ft_footer_last">
            <div class="ft_container">
 <h1>Hyderabad Persian Cats - India’s Most Trusted Pet Store</h1>
    <p>Welcome to Hyderabad Persian Cats, India's favourite pet store! As pet parents ourselves, we see pets as part of our family.</p>

    <h2>Find A Nearby HPC Store By Searching "Pet Store Near Me"</h2>
    <p>We understand that sometimes you need to see, feel and experience products in person before making a purchase. If you are searching for "pet store near me" or a "pet shop near me", your search ends here. We offer convenient dog and cat shopping at offline stores near you, where you can explore our range of products firsthand. Our dedicated staff at each pet store are there to assist you, providing expert advice and personalised recommendations to meet your pet's needs. In addition to searching for “pet store near me", you can even use our store locator tool. Finding the nearest Hyderabad Persian Cats pet store is easy. Simply enter your location, and you'll be directed to the closest pet store in your area.</p>

    <h2>Our Story </h2>
    <p>Our journey began with love for our pets and a desire to make their lives better. It’s the wagging tails and content purrs that inspired us to create products and services that cater to every pet’s needs. From nutritious pet food to fun toys and everything in between, we have got it all covered. Every single product is created with your pet's well-being in mind, so they feel as loved and cared for as they truly deserve.</p>
    <p>At Hyderabad Persian Cats, we are defined by the science and heart behind every action. We take pride in the blend of innovation, quality and heaps of love in everything we offer. Being a team of passionate pet parents ourselves, we have years of research and continual upskilling behind our products. From collaborating with animal healthcare and nutrition experts to establishing state-of-the-art research and manufacturing facilities, we work every day to keep redefining the standards of pet care across the globe.</p>

    <div class="ft_footer_why">
    <h2>Why Hyderabad Persian Cats? </h2>
    <p><b>Quality Assurance:</b> Our products undergo comprehensive tests to ensure they are nutritious and meet the highest quality standards.</p>
    
    <p><b>Expertise:</b> Our team consists of pet enthusiasts and professionals who bring years of experience to cater to your pet's specific needs.</p>
    
    <p><b>Innovative Solutions:</b> From interactive toys to nutritious treats, we have a wide selection of products and services to keep your pets active, healthy, and happy. </p>
    
    <p><b>Customer Satisfaction:</b> Your satisfaction is our priority. We offer the best service and support. We make sure that both you and your pet have an enjoyable experience every time you shop with us.</p>
    
    <p><b>Convenience:</b> You can order online or visit our store by searching for a pet store near me. We provide you with the best pet care solutions. </p>
    </div>
    <h2>Hyderabad Persian Cats - One Stop For All Your Pet’s Needs</h2>
      
    <p>Hyderabad Persian Cats is more than just an online pet shop – it’s a place for pet parents who want nothing but the best for their pets. From the moment you step into our stores or visit us online, you'll find a large variety of high-quality products and services designed specifically for all the needs of your pet.  Be it the nutritious pet food to nourish their adventures, the delightful treats to be their reward for their good behaviour, the engaging toys to amuse them, or the stylish accessories to flaunt their unique personality, we are all over the store with everything you need to make sure your pets are happy and healthy. Additionally, our professional grooming services are available to help your pets look and feel their best. It is a matter of choice for you to either shop for pet products online or physically visit the HPC pet store near you. We are available both ways to meet your requirements.</p>
   
    <h3>Pet Products</h3> 
  <p><b>For Dogs:</b> From the specially formulated <a href="https://headsupfortails.com/collections/dog-food">dog food</a>
                    and
                    <a href="https://headsupfortails.com/collections/dog-treats">dog treats</a> &amp; biscuits that help
                    them grow strong at every life stage to
                    the fun and entertaining <a href="https://headsupfortails.com/collections/dog-toys">dog toys</a>
                    that keep them amused, we've got it all. In addition, when it is time to rest,
                    we have comfortable <a href="https://headsupfortails.com/collections/dog-beds">dog beds</a> and mats
                    where your dog can rest and refresh. We also provide a wide variety of
                    pet grooming supplies, such as shampoos, conditioners, and flea treatments to help your dog look and
                    feel great.
                    Moreover, let's not overlook the fashionable <a href="https://headsupfortails.com/collections/collars">dog collars</a>, harnesses, leashes,
                    jackets, dog raincoats, and accessories that we have.
                </p>

                <p><b>For Cats:</b> From healthy <a href="https://headsupfortails.com/collections/cat-food">cat food</a> and
                    <a href="https://headsupfortails.com/collections/cat-treats">cat treats</a> to keep them lively and
                    energetic, to sanitary
                    <a href="https://headsupfortails.com/collections/cat-litter-accessories">litter solutions</a> for
                    hygiene ,
                    and <a href="https://headsupfortails.com/collections/furniture-scratchers">scratching posts</a> to
                    safeguard your furniture, we are around the corner to assist you. Our cat supplies are top-notch
                    and this assures that your cat gets the best that it can get. Hyderabad Persian Cats gives you a
                    collection that is selected by
                    you and suits every part of your cat's joy and safety. Check our selection of <a href="https://headsupfortails.com/collections/cat-toys">cat toys</a>, treats, grooming
                    essentials, litter supplies,
                    travel accessories, bowls, beds, and collars.
                </p>

                <p><b>For Small Animals:</b> Hyderabad Persian Cats offers a wide range of products for small pets like birds, rabbits, and guinea
                    pigs. Our selection includes nutritious foods with essential roughage for digestive health. With options tailored to each pet's needs, we make it easy to find the perfect products.</p>

    <h3>Pet Services </h3>
    <p>Hyderabad Persian Cats boasts over 68 pet spa locations nationwide that provide expert grooming services for your beloved pets. Our professionally trained staff cares for your pet's comfort more than anything else. They take good care of your pet and give attention to your pet throughout the grooming process. </p>
    
    <p>Our trained professionals are dedicated to creating a stress-free grooming experience for your pets. They handle each pet with gentle care and attention and use their expertise to minimise any discomfort your pet may feel. </p>
    
    <p>We offer a range of grooming services tailored to meet your pet's specific needs, including breed-specific grooming that includes a bath, blow-dry, and haircut. Additionally, our skilled groomers can clip nails, clean ears, and provide gentle grooming around the eyes. We also offer a variety of massages to promote relaxation and well-being.</p>
    <h2>Top Pet Care Brands On Hyderabad Persian Cats </h2>
    
    <p>Your pets deserve nothing but the best, and at Hyderabad Persian Cats, we're dedicated to providing just that. Explore our extensive 
      collection of premium pet food brands, including Farmina N&amp;D, <a href="https://headsupfortails.com/collections/royal-canin-dog-food-cat-food">Royal Canin</a>, Pedigree, Orijen, Acana, 
      <a href="https://headsupfortails.com/collections/whiskas">Whiskas</a>, Drools, Sheba, Me O, and more. For those seeking fresh and wholesome options, don't miss out on Sara’s Wholesome Dog Food range.</p>
    
    <p>Make playtime even more enjoyable with our selection of exciting pet toy brands, featuring favourites like Hyderabad Persian Cats, Dash Dog, Kong, Trixie, GiGwi, and many others. Whether your companion prefers a game of fetch or a plush toy to snuggle with, we have something for every pet's preference.</p>
    
    <p>Pamper your pet with the best pet grooming brands available, ensuring they look and feel their best every day. Choose from top brands such as Isle of Dogs, Bubble Up, Wahl, Forcans, Skout’s Honor, TropiClean, Himalaya, M-Pets, Petkin, Virbac, and more to elevate their grooming experience.</p>

    <h2>Where There Is A Pet, There Is HPC</h2>
    <p>With over 100+ pet stores and 80+ expert pet spas, Hyderabad Persian Cats is your go-to destination for everything your pets want and you need. Hyderabad Persian Cats has a presence in over 20 cities across India, including Delhi NCR, Mumbai, Bengaluru, Pune, Chennai,
      Chandigarh and more! A HPC Store is where you will find a wide variety of food, treats, toys, accessories,
      bedding, grooming and more essentials, as well as spa services for your pet. It is an experience that you can have
      with your pet, as most HPC Stores are in pet-friendly locations! To find a HPC Store near you, all you need to do 
      is search “HPC pet store near me” online, or use the store locator tool on the Hyderabad Persian Cats website.</p>

    <div class="ft_home_faq">
                <h2>FAQs </h2>
                <p><b>1. What services are available at the HPC pet store near me?</b></p>
                <p>A: Your nearest HPC Store offers free home delivery on all orders, and 5000+ pet products to choose
                    from, including food, treats, bedding, toys, walk gear, accessories and much more! Many HPC Stores
                    are also HPC Spas, where we offer a range of grooming services tailored to meet your pet's specific
                    needs, including breed-specific grooming that includes a bath, blow-dry, and haircut. Additionally,
                    our gentle groomers can clip nails, clean ears, and provide gentle grooming around the eyes. We also
                    offer a variety of massages to promote relaxation and holistic well-being.
                </p>
                <p><b>2. How can I locate a HPC pet store near me? </b></p>
                <p>A: To find a HPC Store near you, all you need to do is search “HPC pet store near me” online, or
                    use the store locator tool on the Hyderabad Persian Cats website. Just select your city and find the one
                    closest to you!
                </p>

                <p><b>3. How many stores does Hyderabad Persian Cats have? </b></p>
                <p>A: Hyderabad Persian Cats has 100+ pet stores and 80+ expert spas in 20 cities across India! Delhi,
                    Mumbai, Bengaluru, Chennai, Pune, Chandigarh and more have multiple pet stores, so it becomes easy
                    to find one closest and most convenient to you and your pet.
                </p>

                <p><b>4. When did Hyderabad Persian Cats start? </b></p>
                <p>A: Hyderabad Persian Cats was founded in 2008 by Rashi Sanon Narang. From starting out in a small room,
                    HPC is now a family of many across cities, and now even globally with our new store and website in
                    Singapore
                </p>

                <p><b>5. How to give your dog a spa day? </b></p>
                <p>A: If you are looking to give your dog a relaxing spa day and a refresh, you can book an appointment
                    at your nearest HPC Spa! Search <a href="https://headsupfortails.com/pages/pet-spa">"pet spa near
                        me"</a> or use the store locator tool on our website to find one closest to you. Select from a
                    wide range of grooming services including breed-specific grooming that includes a bath, blow-dry,
                    and haircut. Additionally, our gentle groomers can clip nails, clean ears, and provide gentle
                    grooming around the eyes. We also offer a variety of massages to promote relaxation and holistic
                    well-being.
                </p>
                </div>
              </div>
       </div>

    
    
    
    
       

    
      
    <div class="mob_menu_footer">
      <div class="mob_menu_finner">
        <div class="mob_footer_home ${location.pathname === '/' ? 'mob_active' : ''}">
          <a href="/">
            <div class="home_img_icon mob_icon_footer"></div>
            <p>Home</p>
          </a>
        </div>

        <div class="mob_footer_home ${location.pathname === '/categories' ? 'mob_active' : ''}">
          <a href="/categories">
            <div class="category_img_icon mob_icon_footer"></div>
            <p>Category</p>
          </a>
        </div>

        <div class="mob_footer_home MNV_HpcOfferZone ${location.pathname === '/offer-zone' ? 'mob_active' : ''}">
          <a href="/offer-zone">
            <div class="hpc_img_icon mob_icon_footer"></div>
            <p>Offer Zone</p>
          </a>
        </div>
        
        
        
        
        <div class="mob_footer_home ">

          
             <a href="javascript:void(0);" id="kp-account2" onclick="handleKpAndShopifyLogin('https://headsupfortails.com/pages/profile')"> <!-- window.location.pathname -->
               
            <div class="account_img_icon mob_icon_footer nlr_header_login"></div>
            <p>Account</p>
          </a>
        
        
        </div>
      </div>
    </div>
  
    </footer>



</div><script>

     document.addEventListener("DOMContentLoaded", function(event) {
          var lazyImages = [].slice.call( document.querySelectorAll(".hpclazy > source"))
       
          if ("IntersectionObserver" in window && 'IntersectionObserverEntry' in window) {
             let lazyImageObserver =
              new IntersectionObserver(function(entries, observer) {
                 entries.forEach(function(entry) {
                
                  if (entry.isIntersecting) {
                      
                     let lazyImage = entry.target;
                     lazyImage.srcset = lazyImage.dataset.srcset;
                     lazyImage.nextElementSibling.srcset = lazyImage.dataset.srcset;
                     lazyImage.nextElementSibling.classList.add('fade-in');
                     lazyImage.parentElement.classList.remove("hpclazy");
                    lazyImageObserver.unobserve(lazyImage);
                   
                   }
                });
               });

             lazyImages.forEach(function(lazyImage) {
              lazyImageObserver.observe(lazyImage);
             });
          } else {

            // Not supported, load all images immediately
            let active = false;

            const lazyLoad = function() {
              if (active === false) {
                active = true;
                setTimeout(function() {
                  lazyImages.forEach(function(lazyImage) {
                    if ((lazyImage.getBoundingClientRect().top <= window.innerHeight && lazyImage.getBoundingClientRect().bottom >= 0) && getComputedStyle(lazyImage).display !== "none") {
                      lazyImage.srcset = lazyImage.dataset.srcset;
                      lazyImage.nextElementSibling.src = lazyImage.dataset.srcset;
                      lazyImage.nextElementSibling.classList.add('fade-in');
                      lazyImage.parentElement.classList.remove("hpclazy");

                      lazyImages = lazyImages.filter(function(image) {
                        return image !== lazyImage;
                      });

                      if (lazyImages.length === 0) {
                        document.removeEventListener("scroll", lazyLoad);
                        window.removeEventListener("resize", lazyLoad);
                        window.removeEventListener("orientationchange", lazyLoad);
                      }
                    }
                  });

                  active = false;
                }, 400);
              }
            };

            document.addEventListener("scroll", lazyLoad);
            window.addEventListener("resize", lazyLoad);
            window.addEventListener("orientationchange", lazyLoad);
           }

     
    });
        

      </script><ul hidden="">
      <li id="a11y-refresh-page-message">Choosing a selection results in a full page refresh.</li>
      <li id="a11y-new-window-message">Opens in a new window.</li>
    </ul><script>
      window.shopUrl = 'https://headsupfortails.com';
      window.routes = {
        cart_add_url: '/cart/add',
        cart_change_url: '/cart/change',
        cart_update_url: '/cart/update',
        cart_url: '/cart',
        predictive_search_url: '/search/suggest'
      };

      window.cartStrings = {
        error: \`There was an error while updating your cart. Please try again.\`,
        quantityError: \`You can only add [quantity] of this item to your cart.\`
      }

      window.variantStrings = {
        addToCart: \`Add\`,
        soldOut: \`Sold out\`,
        unavailable: \`Unavailable\`,
      }

      window.accessibilityStrings = {
        imageAvailable: \`Image [index] is now available in gallery view\`,
        shareSuccess: \`Link copied to clipboard\`,
        pauseSlideshow: \`Pause slideshow\`,
        playSlideshow: \`Play slideshow\`,
      }
    </script><style>
.FAD_outer{position:fixed;top:0;left:0;bottom:0;right:0;width:100%;height:100%;background-color:rgba(0,0,0,0.6);z-index:999;display:none;}
  .FAD_content{position:fixed;width:420px;height:280px;top:50%;left:50%;margin-left:-210px;margin-top:-140px;z-index:9999;display:none;}
  .FAD_content img{width:100%;height:auto;}
  .FAD_content button{ 
      position: absolute;
      right: -18px;
      top: -18px;
      border-radius:50%;
      border: 1px solid #fff;
      width: 36px;
      height: 36px;
      background-color: #fff;
      background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cancel_1.svg?v=1607425266);
      background-size: 12px;
      background-repeat: no-repeat;
      background-position: center;
      cursor: pointer;
      outline: none;
      box-shadow: none;
  }
  @media(max-width:766px){
    .FAD_content {
            position: fixed;
        width: 320px;
        height: 250px;
        top: 50%;
        left: 50%;
        margin-left: -160px;
        margin-top: -125px;
        z-index: 9999;
    }
  }
  
</style><div class="FAD_outer"></div><div class="FAD_content">
<button></button>
  <img feed_src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/for_product_page.webp?v=1725885437">
</div><script>
  //\$('document').ready(function(){

    \$(document).on("click", ".PDP_feedDog_section", function(){
    //\$('.PDP_feedDog_section').click(function(){
      \$('.FAD_content').find('img').each(function(){
            var feed_src = \$(this).attr('feed_src');
           \$(this).attr('src',feed_src);
          })
      \$('.FAD_outer').show();
      \$('.FAD_content').show();
    })
    \$('.FAD_content button, .FAD_outer').click(function(){
      \$('.FAD_outer').hide();
      \$('.FAD_content').hide();
    })
    
 // })
</script><style>
  a#whatsapp-message {
    display: flex;
    position: fixed;
    right: 1.5rem;
    bottom: 4rem;
    z-index: 1;
    background: #fff;
    border-radius: 4px;
    padding: 6px;
    box-shadow: 0 0 10px -4px;
            border-radius: 50%;
}
  a#whatsapp-message img {
    width: 30px;
    height: 30px;
    display: block;
}
 /* a#whatsapp-message span {
    display: block !important;
    padding: 0px;
    line-height: 30px;
    font-size: 14px;
    color: #ff9944;
    font-weight: 700;
    padding-left: 6px;
    padding-right: 6px;
}*/
  @media(max-width:1024px){
    a#whatsapp-message{bottom:6rem;}

      a#whatsapp-message {
        bottom: 9rem;
        z-index: 999;

    }
  }
</style><a id="whatsapp-message" href="javascript:void(0)">
  <img srcset="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/whatsapp_icon.svg?v=1636627048">
 
</a><style>
  .ct_overlay{
   	position:fixed;left:0;right:0;top:0;bottom:0;width:100%;height:100%;
    background-color:rgba(0,0,0,0.6);z-index:999;display:none;
  }
  .ct_popup{
   	    width: 385px;
    background: #fff;
    box-shadow: 0 4px 13px rgba(0,0,0,.4);
    position: fixed;
    right: 80px;
    bottom: 124px;
    height: 420px;
    z-index: 9999;
    border-radius: 10px;
    padding: 24px 0px;
    display:none;
   
  }
  .ct_content{box-sizing:border-box; 
    padding:0px 16px;
    max-height:258px;
    overflow:auto;
  }
  .ct_question{
   	border-bottom: 1px dashed #E4E4E4; 
  }
  
  .ct_question h3{
   	cursor: pointer;
    font-size: 15px !important;
    font-weight: 600;
    margin: 0px;
    line-height: 42px !important; 
  }
  .ct_question h3 span{
   	float:right; 
  }
  .ct_ans{
   display:none; 
  }
  .ct_ans p{
   	display: block;
    color: #7B7B7B;
    font-size: 14px;
    line-height: 1.4; 
  }
  .ct_header{
   margin-bottom:8px;
    display:inline-block;
    width:100%;
    padding:0px 16px;
  }
  .ct_header p{
   	margin-bottom: 0px;
    font-size: 20px !important;
    font-weight: 500;
    line-height: unset; 
    margin-top:0;
    color:#121212;
  }
  
  .ct_header span{
   display: inline-block;
    width: 38px;
    height: 3px;
    background-color: #f94; 
  }
  .ct_ans a{
    color: blue !important; 
  }
  .ct_btn{
  	margin: 0px;
    text-align: center;
    margin-top: 10px; 
    padding:0px 16px
  }
  .ct_btn a{
   	border: 1px solid #65CE72;
    background-color: #65CE72;
    color: #fff !important;
    line-height: 44px !important;
    width: 200px;
    font-size:14px;
    font-weight:600;
    border-radius: 2px; 
    padding:10px;
  }
  
  .ct_popup::after{
   content: "";
    width: 0;
    height: 0;
    border-top: 20px solid transparent;
    border-bottom: 20px solid transparent;
    border-right: 20px solid #fff;
    right: 0px;
    position: absolute;
    bottom: -15px;
  }
  .ct_active h3 span{
   display:none; 
  }
  .ct_icon{
   z-index:9999 !important; 
  }
  .ct_fixed{
   overflow:hidden !important; 
  }
  @media(max-width:766px){
   .ct_popup {
      width: 310px;
      right: 40px;
      bottom: 172px;
      padding: 24px 0px;
     height:370px;
  } 
    .ct_question h3 {
        font-size: 12px !important;
    }
    .ct_header h3{
     font-size:16px !important; 
    }
    .ct_header{
     margin-bottom:0px; 
    }
    .ct_popup{
     padding:16px 0px; 
    }
    .ct_question h3, .ct_btn a{
     line-height: 36px !important; 
    }
    .ct_content{
     max-height:222px; 
    }
    .ct_ans p{
     font-size:12px; 
    }
  }
</style><div class="ct_overlay"></div><div class="ct_popup">
  <div class="ct_header">
    <p>FAQs</p>
    <span></span>
  </div>
  <div class="ct_content">
    <div class="ct_question">
      <h3>Do we sell pets?
        <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        <p>No, we do not sell pets, we only sell products pets need. However, we do help shelter animals across India 
          find their forever families. If you’re looking to adopt a pet, please visit<br>
          <a href="http://petadoption.headsupfortails.com/" target="_blank">https://petadoption.headsupfortails.com/</a>
        </p>
      </div>
    </div>
    
    <div class="ct_question">
      <h3>Delivery timeline
      <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        	<p>Once an order is placed, it will be dispatched in 1-2 working days. 
              After shipping, delivery will take 2-5 business days.</p>
        
            <p>Deliveries within Delhi NCR will be done within 48 hours from the date of order.</p>
        
            <p>Personalised Orders may take 10-15 days for delivery.</p>
        
            <p>You will also receive an email and SMS with tracking details to track your package.</p>
      
        <p>Note: Orders can also be tracked through this chatbot (Main Menu).</p>
      </div>
    </div>
	
	<div class="ct_question">
      <h3>Exchange &amp; Return Policy
      <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        	<p>Exchange is allowed only on certain items (within 7 days)
              Please refer to the following link:</p>
              <p><a href="https://headsupfortails.com/pages/faqs">https://headsupfortails.com/pages/faqs</a></p>
      </div>
    </div>
	
	<div class="ct_question">
      <h3>What size would fit my pet?
      <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        	<p>Please refer to the size chart provided on the product details page for product specific sizing.
              For further queries, please contact Customer Service.</p>
      </div>
    </div>
	
	<div class="ct_question">
      <h3>What are the modes of payment we accept?
      <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        <p>Credit Cards (Domestic &amp; International), Cash on Delivery, Debit Cards, UPI and NetBanking.</p>
      </div>
    </div>
	
	
	
	<div class="ct_question">
      <h3>Do we customize?
      <span><!--?xml version="1.0"?-->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" version="1.1" width="12" height="12" x="0" y="0" viewBox="0 0 426.66667 426.66667" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path xmlns="http://www.w3.org/2000/svg" d="m405.332031 192h-170.664062v-170.667969c0-11.773437-9.558594-21.332031-21.335938-21.332031-11.773437 0-21.332031 9.558594-21.332031 21.332031v170.667969h-170.667969c-11.773437 0-21.332031 9.558594-21.332031 21.332031 0 11.777344 9.558594 21.335938 21.332031 21.335938h170.667969v170.664062c0 11.777344 9.558594 21.335938 21.332031 21.335938 11.777344 0 21.335938-9.558594 21.335938-21.335938v-170.664062h170.664062c11.777344 0 21.335938-9.558594 21.335938-21.335938 0-11.773437-9.558594-21.332031-21.335938-21.332031zm0 0" fill="#ff9944" data-original="#000000" style="" class=""></path></g></svg>
</span>
      </h3>
      <div class="ct_ans">
        	<p>Yes, we do customise according to your pet’s needs. 
              We can have beds, bowls, name tags, collars, leashes, 
              toys, and almost anything else specially designed to suit your pet.
        </p>
      </div>
    </div>
    
  </div>
  
  <p class="ct_btn">
    <a href="https://api.whatsapp.com/send?phone=919717526240&amp;text=Hi" target="popup">Talk to Customer Service</a>
  </p>
</div><script>
  \$('document').ready(function(){
    \$('.ct_question').click(function(){
    	
      
      if(\$(this).hasClass('ct_active')){
        \$(this).find('.ct_ans').hide();
        \$(this).removeClass('ct_active');
      }else{
        \$('.ct_ans').hide();
         \$('.ct_question').removeClass('ct_active');
        \$(this).addClass('ct_active');
        \$(this).find('.ct_ans').show();
        
      }
      
      
    })
  
  })
</script><script>
    window.BOLD = window.BOLD || {};
        window.BOLD.options = window.BOLD.options || {};
        window.BOLD.options.settings = window.BOLD.options.settings || {};
        window.BOLD.options.settings.v1_variant_mode = window.BOLD.options.settings.v1_variant_mode || true;
        window.BOLD.options.settings.hybrid_fix_auto_insert_inputs =
        window.BOLD.options.settings.hybrid_fix_auto_insert_inputs || true;
</script><script>window.BOLD = window.BOLD || {};
    window.BOLD.common = window.BOLD.common || {};
    window.BOLD.common.Shopify = window.BOLD.common.Shopify || {};
    window.BOLD.common.Shopify.shop = {
      domain: 'headsupfortails.com',
      permanent_domain: 'headsupfortails.myshopify.com',
      url: 'https://headsupfortails.com',
      secure_url: 'https://headsupfortails.com',
      money_format: "₹{{amount }}",
      currency: "INR"
    };
    window.BOLD.common.Shopify.customer = {
      id: null,
      tags: null,
    };
    window.BOLD.common.Shopify.cart = {"note":null,"attributes":{},"original_total_price":0,"total_price":0,"total_discount":0,"total_weight":0.0,"item_count":0,"items":[],"requires_shipping":false,"currency":"INR","items_subtotal_price":0,"cart_level_discount_applications":[],"checkout_charge_amount":0};
    window.BOLD.common.template = 'index';window.BOLD.common.Shopify.formatMoney = function(money, format) {
        function n(t, e) {
            return "undefined" == typeof t ? e : t
        }
        function r(t, e, r, i) {
            if (e = n(e, 2),
                r = n(r, ","),
                i = n(i, "."),
            isNaN(t) || null == t)
                return 0;
            t = (t / 100).toFixed(e);
            var o = t.split(".")
                , a = o[0].replace(/(\\d)(?=(\\d\\d\\d)+(?!\\d))/g, "\$1" + r)
                , s = o[1] ? i + o[1] : "";
            return a + s
        }
        "string" == typeof money && (money = money.replace(".", ""));
        var i = ""
            , o = /\\{\\{\\s*(\\w+)\\s*\\}\\}/
            , a = format || window.BOLD.common.Shopify.shop.money_format || window.Shopify.money_format || "\$ {{ amount }}";
        switch (a.match(o)[1]) {
            case "amount":
                i = r(money, 2, ",", ".");
                break;
            case "amount_no_decimals":
                i = r(money, 0, ",", ".");
                break;
            case "amount_with_comma_separator":
                i = r(money, 2, ".", ",");
                break;
            case "amount_no_decimals_with_comma_separator":
                i = r(money, 0, ".", ",");
                break;
            case "amount_with_space_separator":
                i = r(money, 2, " ", ",");
                break;
            case "amount_no_decimals_with_space_separator":
                i = r(money, 0, " ", ",");
                break;
            case "amount_with_apostrophe_separator":
                i = r(money, 2, "'", ".");
                break;
        }
        return a.replace(o, i);
    };
    window.BOLD.common.Shopify.saveProduct = function (handle, product) {
      if (typeof handle === 'string' && typeof window.BOLD.common.Shopify.products[handle] === 'undefined') {
        if (typeof product === 'number') {
          window.BOLD.common.Shopify.handles[product] = handle;
          product = { id: product };
        }
        window.BOLD.common.Shopify.products[handle] = product;
      }
    };
    window.BOLD.common.Shopify.saveVariant = function (variant_id, variant) {
      if (typeof variant_id === 'number' && typeof window.BOLD.common.Shopify.variants[variant_id] === 'undefined') {
        window.BOLD.common.Shopify.variants[variant_id] = variant;
      }
    };window.BOLD.common.Shopify.products = window.BOLD.common.Shopify.products || {};
    window.BOLD.common.Shopify.variants = window.BOLD.common.Shopify.variants || {};
    window.BOLD.common.Shopify.handles = window.BOLD.common.Shopify.handles || {};window.BOLD.common.Shopify.saveProduct(null, null);window.BOLD.apps_installed = {"Product Options":2} || {};window.BOLD.common.Shopify.metafields = window.BOLD.common.Shopify.metafields || {};window.BOLD.common.Shopify.metafields["bold_rp"] = {};window.BOLD.common.Shopify.metafields["bold_csp_defaults"] = {};window.BOLD.common.cacheParams = window.BOLD.common.cacheParams || {};
</script><style>
.bold_options{margin-bottom:20px}.bold_options:empty{display:none}.bold_option_product_info{text-align:center;margin:0 0 25px}.bold_option_product_info_title{font-size:18px;font-weight:700}.bold_option_product_info_description{text-align:left}.bold_option_product_info_image img{max-height:150px}.bold_option:not(:empty){padding-bottom:5px;margin-bottom:5px}.bold_option_product_title{font-size:16px;margin-bottom:20px}.bold_option_title,.bold_option_value_price{font-weight:400}.bold_option_dropdown .bold_option_element{margin-left:5px}.bold_option_value{margin-right:15px}.bold_option_value_price,.bold_out_of_stock_message{display:inline;font-size:80%}.bold_option_dropdown_out_of_stock,.bold_option_out_of_stock .bold_option_title,.bold_option_out_of_stock .bold_option_value_element,.bold_option_out_of_stock .bold_option_value_price,.bold_option_out_of_stock .bold_option_value_title{opacity:.5}.bold_option_checkboxmulti .bold_option_element,.bold_option_dropdownmulti .bold_option_element,.bold_option_radio .bold_option_element,.bold_option_swatch .bold_option_element,.bold_option_textarea .bold_option_element{display:block}.bold_option_textboxmulti .bold_option_value{display:block;margin-left:0}.bold_option_displaytext p:last-child{margin-bottom:0}.bold_option_displaytext p{white-space:pre-wrap}.bold_option_element,.bold_option_element input,.bold_option_element select,.bold_option_element textarea{height:auto}.bold_option_element input[type=radio]{-webkit-appearance:radio;width:auto}.bold_help_text{font-style:italic;color:#848484;display:block}.bold_tooltip{position:relative;display:inline-block;background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAQAAAD9CzEMAAACR0lEQVR4Ae2Vz0obURTGf4mTiLEbSZhQW/sGRREi8UGEZtGNJOQFWhLzANq6tUjAdqvYQDZF6FsUg6uqLYrdqGmhSvNnM90cDsjMZWbu0ILg7y7Pd893c+79MjxwL0izTIsuR/QZM6bPEV3WKJMmMc/Y5AeeYV3whjmscdlhjBeyRrQpYMFLfuJFXH0qxCLDhzsNfrNLlRJ5smQpUKLGHjd3NG0cIpLjM56ur6wyZdBVOUaVHJCLdnptzx9e4YSoGwxQCxxCea/yY54ThXlO0UGFXq1Kv+ASlSKHuu8FmHH5pad3iUNRf8U1eYzs6OwDh6OnDGKBoVS3janVWL2G2AbQ1Og9IZBNfZiOlUGGE6lvEEBa/3NWwcoAalI/J4WPZU3tFLZMcytdlvDRktIuSdiXLk18dKVUJQl16dLBx5GUSiShLF16+OhLKQ/WlwyuKK7wIRkgm8hgUrPw3w10RIV/NSK9ZFuDkEvWZ1qzNgh5pmtS2ktk8FEUDfOPuyFnbfCIW/Og01xoli0NdEBnpAjgrX7NMlYGWb5JfZ1A5jQLDSuDllSHzGKgLZIB87ENFvWTuYWRgsbtlCJxeMx32XnJDGao6CkPKcZo39N9K4TQVukpC0RhUU/v8Y5QHA5UPqBJBjOQpcVQ9Z+YIAI51AKPE2pMG2JVl4cp7ZkiIo4OStLNPnXKuEwyiUuZOh1JrQ6HCWJR4Rov4rpkBQvybDMKbT5kixmsecoG58bmZ6wzS2LSLNGkQ48rRoy4okeHBiVS3AMe+Asl4wJqmp6/FwAAAABJRU5ErkJggg==);background-repeat:no-repeat;width:16px;height:16px;background-size:16px 16px;top:3px}.bold_option_swatch_title,.bold_tooltip>:first-child{position:absolute;width:140px;color:#fff;background:#000;height:1px;line-height:1px;padding:0;text-align:center;opacity:0;border-radius:4px;transition:all .4s;left:50%;transform:translateX(-50%);z-index:999;bottom:30px;margin-bottom:-.5em;margin-top:0}.bold_option_swatch_title span{height:1px;line-height:1px}.bold_option_swatch_title:after,.bold_tooltip>:first-child:after{content:'';position:absolute;left:50%;margin-left:-4px;width:0;height:0;border-right:4px solid transparent;border-left:4px solid transparent;border-top:4px solid #000;top:100%}.bold_option_value:hover .bold_option_swatch_title,.bold_tooltip:hover>:first-child{opacity:.8;margin-bottom:0;height:auto;line-height:1em;padding:1em}.bold_option_value:hover .bold_option_swatch_title span{height:1em;line-height:1em}.bold_option_swatch .bold_option_value .bold_option_swatch_title .bold_option_value_title,.bold_tooltip>:not(a){pointer-events:none}.bold_option_title .bold_tooltip img{height:inherit}.bold_option_swatch .bold_option_value:hover .bold_option_swatch_title .bold_option_value_title,.bold_option_swatch .bold_option_value:hover .bold_option_swatch_title .bold_option_value_title img{height:initial}.bold_option_swatch .bold_option_value .bold_option_swatch_title .bold_option_value_title img{height:1px}.bold_option label{display:inline}.bold_option input[name="qty[]"]{width:50px;padding:5px;height:auto}.bold_option input[type=color]{box-sizing:initial;width:50px;padding:5px;height:25px}.bold_option_total>div{padding:5px 12px;background:#fff;text-align:center}.bold_option_total span{color:#ad0000;font-weight:700;display:inline-block;margin:0 5px}.bold_option_swatch .bold_option_value{margin-bottom:5px}.bold_option_swatch .bold_option_value_element{box-sizing:border-box;box-shadow:0 0 2px 1px rgba(0,0,0,.2);border:3px solid #fff}.bold_swatch_selected.bold_option_value_element{box-shadow:0 0 0 1px #b3b3b3;border:3px solid #b3b3b3}.bold_option_swatch .bold_option_value{vertical-align:top}.bold_option_value_swatch{box-sizing:border-box;position:relative;border:1px solid #fff}.bold_option_swatch .bold_option_value{position:relative;display:inline-block;margin-right:5px}.bold_option_swatch .bold_option_value_element{display:inline-block}.bold_option_swatch_title{top:auto;bottom:100%;font-size:80%;line-height:1.5}.bold_option_swatch_title:after{top:100%;bottom:auto;border-top:4px solid #000;border-bottom:4px solid transparent}.bold_option_value:hover .bold_option_swatch_title{margin-bottom:.5em}.bold_option_swatch_title>*{display:block}.bold_option_swatch .bold_option_value_quantity{display:block;width:38px;height:0;transition:all .32s}.bold_option_swatch span.bold_option_value_quantity{height:inherit;margin-bottom:3px;transition:all .3s}.bold_option_swatch input[type=checkbox]{display:none}.bold_option_value_swatch>span{display:block;width:100%;height:100%;left:0;top:0;position:absolute;background-position:center;background-repeat:no-repeat;background-size:100%}.bold_option_value_swatch>span:nth-child(2){width:50%;left:50%}.bold_option_value_swatch>span:nth-child(3){top:50%;height:50%}.bold_option_value_swatch>span:nth-child(4){left:50%;top:50%;width:50%;height:50%}.bold_option_value_swatch{display:block}.bold_option_value_swatch{width:32px;height:32px}.bold_error_message,.bold_option_error,.bold_option_error .bold_option_title{color:red}.bold_option_error .bold_option_value_title.bold_option_not_error{color:initial}.bold_error_message{display:block}.bold_hidden{display:none!important}.bold_spinner{margin:0 auto;width:90px;text-align:center}.bold_spinner>div{width:15px;height:15px;margin:0 5px;background-color:rgba(0,0,0,.25);border-radius:100%;display:inline-block;-webkit-animation:sk-bouncedelay 1.4s infinite ease-in-out both;animation:sk-bouncedelay 1.4s infinite ease-in-out both}.bold_spinner :nth-child(1){-webkit-animation-delay:-.32s;animation-delay:-.32s}.bold_spinner :nth-child(2){-webkit-animation-delay:-.16s;animation-delay:-.16s}@-webkit-keyframes sk-bouncedelay{0%,100%,80%{-webkit-transform:scale(0)}40%{-webkit-transform:scale(1)}}@keyframes sk-bouncedelay{0%,100%,80%{-webkit-transform:scale(0);transform:scale(0)}40%{-webkit-transform:scale(1);transform:scale(1)}}
</style><script>
  window.BOLD.common.cacheParams.options = 1782477118;
</script><link href="//headsupfortails.com/cdn/shop/t/937/assets/bold-options.css?v=129761028710327507011782735767" rel="stylesheet" type="text/css" media="all"><script src="https://options.shopapps.site/js/options.js" type="text/javascript"></script><script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Hyderabad Persian Cats",
  "alternateName": "HPC",
  "url": "https://headsupfortails.com/",
  "logo": "https://cdn.shopify.com/s/files/1/0086/0795/7054/files/HPC_logo_3.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "011-408-45122",
    "contactType": "customer service",
    "contactOption": "TollFree",
    "areaServed": "IN",
    "availableLanguage": ["en","Hindi"]
  },
  "sameAs": [
    "https://www.facebook.com/HeadsUpForTails/",
    "https://twitter.com/hpcindia",
    "https://www.instagram.com/headsupfortails",
    "https://www.youtube.com/c/HeadsUpForTailsOfficial",
    "https://www.pinterest.com/headsupfortails",
    "https://headsupfortails.com/"
  ]
}
</script><script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
  "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://headsupfortails.com"
    }]
  }
  </script><script type="application/ld+json">
 {
   "@context": "https://schema.org",
   "@type": "WebSite",
   "name": "Hyderabad Persian Cats",
   "potentialAction": {
     "@type": "SearchAction",
     "target": "https://headsupfortails.com/search?q={search_term_string}",
     "query-input": "required name=search_term_string"
   },
   "url": "https://headsupfortails.com"
 }
</script><style>
  .pop_loc_outer {
    position: fixed;
    top: 0;
    z-index: 999;
    left: 0;
    width: 100%;
    height: 100%;
    display: none;
  }
  .pop_over_lay {
    position: fixed;
    width: 100%;
    background: rgba(0, 0, 0, 0.5);
    left: 0;
    top: 0;
    height: 100%;
    z-index: 3;
    display: block !important;
  }

  /* ── Pincode popup ── */
  .loc_popup {
    position: absolute;
    top: 100px;
    right: 348px;
    z-index: 4;
    background: #fff;
    width: 300px;
    padding: 28px 24px 24px;
    border-radius: 20px;
    box-shadow: 0 4px 17.1px 1px rgba(255, 109, 31, 0.30);
    display: none;
  }
  .loc_popup::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    border-bottom: 10px solid #fff;
  }
  .loc_popup p.loc_desc {
    color: #222;
    text-align: center;
    font-family: Rubik, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 120%;
    margin: 0 0 20px;
  }

  /* Pincode input row */
  .loc_form {
    border-radius: 6px;
    background: #F7F7F7;
    display: flex;
    gap: 10px;
    padding: 4px;
    align-items: center;
    padding-left: 16px;
  }
  .loc_form input {
    width: calc(100% - 70px);
    border: none;
    background: transparent;
    color: #000;
    font-family: Rubik, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 141%;
    outline: none;
  }
  .loc_form input::placeholder {
    color: #000;
    opacity: 0.49;
    font-size: 14px;
    font-weight: 400;
  }
  .loc_form input::-webkit-inner-spin-button,
  .loc_form input::-webkit-outer-spin-button {
    display: none;
  }
  .loc_form button {
    border-radius: 6px;
    background: #FF6D1F;
    border: none;
    color: #fff;
    text-align: center;
    font-family: Rubik, sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 141%;
    height: 34px;
    width: 70px;
    cursor: pointer;
    flex-shrink: 0;
  }
  p.loc_error {
    color: #E0001E;
    font-family: Rubik, sans-serif;
    font-size: 11px;
    font-weight: 300;
    line-height: 2;
    text-align: left;
    margin: 0;
    display: none;
  }
  .loc_back_link {
    display: none;
    text-align: center;
    color: #FF6D1F;
    font-family: Rubik, sans-serif;
    font-size: 13px;
    font-weight: 400;
    margin-top: 12px;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
    width: 100%;
  }

  /* Close button */
  .loc_cross {
    position: absolute;
    top: 6px;
    right: 10px;
    cursor: pointer;
    display: block;
    z-index: 5;
    width: 20px;
    text-align:center;
  }
  .loc_cross img {
    height: 10px;
    width: 10px;
  }

  /* ── Address selection popup (logged-in users with saved addresses) ── */
  .loc_popup_after {
    position: absolute;
    top: 100px;
    right: 248px;
    z-index: 4;
    background: #fff;
    width: 360px;
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    display: none;
  }
  .loc_popup_after::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    border-bottom: 10px solid #fff;
  }
  .loc_popup_header {
    border-bottom: 1px solid #EBEBEB;
    padding: 20px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .loc_popup_header h2 {
    margin: 0;
    color: #222;
    font-family: Rubik, sans-serif;
    font-size: 17px;
    font-weight: 400;
    line-height: 19.6px;
  }
  .locations_account {
    padding: 22px 16px;
    max-height: 350px;
    overflow-y: auto;
  }
  .loc_all_address {
    padding: 0 0 16px;
  }
  .loc_addnew {
    display: flex;
    gap: 20px;
    justify-content: space-between;
  }
  .loc_pin {
    color: #FF6D1F;
    text-align: center;
    font-family: Rubik, sans-serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 1;
    display: inline-flex;
    gap: 4px;
    align-items: center;
    cursor: pointer;
  }
  .loc_addresses {
    border-radius: 6px;
    border: 0.6px solid #EBEBEB;
    background: #fff;
    box-shadow: 0px 4px 5px 0px rgba(0, 0, 0, 0.02);
    padding: 14px;
    display: flex;
    gap: 12px;
    justify-content: space-between;
    margin-bottom: 16px;
    cursor: default;
  }
  .loc_addresses:last-child {
    margin-bottom: 0;
  }
  .loc_add_head h2 {
    margin: 0;
    color: #151515;
    font-family: Rubik, sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: normal;
    letter-spacing: 0.16px;
  }
  .loc_add_head p {
    color: #767676;
    font-family: Rubik, sans-serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 1.8;
    letter-spacing: 0.13px;
    margin: 0;
  }
  .loc_add_head p span {
    color: #000;
    font-weight: 600;
  }
 .loc_radio_div span {
    width: 18px;
    height: 18px;
    border: 1px solid #767676;
    border-radius: 100%;
    display: block;
    position: relative;
    cursor: pointer;
    flex-shrink: 0;
  }
  .loc_r_active .loc_radio_div span {
    border-color: #FF6D1F;
  }
  .loc_r_active .loc_radio_div span:after {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 100%;
    background: #FF6D1F;
    top: 50%;
    left: 50%;
    margin-top: -6px;
    margin-left: -6px;
  }
  .loc_radio_heading {
    display: flex;
    gap: 12px;
  }
  .loc_emptry_address p {
    margin: 0;
    font-family: Rubik, sans-serif;
    font-size: 13px;
  }
  .Hide_loc_scroll
  {
    overflow:hidden!important;
  }
  /* ── Mobile ── */
  @media (max-width: 767px) {
    .loc_popup,
    .loc_popup_after {
      position: fixed !important;
      top: 125px !important;
      left: 50% !important;
      right: auto !important;
      transform: translateX(-50%) !important;
    }
    .loc_popup::before{
      left:13%;
    }
    .loc_popup_after::before 
    {
      left:10%;
    }
    .loc_popup_header {
      padding: 22px 12px;
    }
    .locations_account {
      padding: 22px 12px;
    }
  }
  @media (min-width: 768px) and (max-width: 1190px) {
    .loc_popup,
    .loc_popup_after {
      left: 20px;
      top: 125px;
    }
  }
</style><style>
  @media (max-width: 767px) {
    .loc_popup,
    .loc_popup_after {
      top: 75px !important;
    }
    body:has(#lgAppWidget.lg-app-widget_active) .loc_popup,
    body:has(#lgAppWidget.lg-app-widget_active) .loc_popup_after {
      top: 135px !important;
    }
  }
  @media (min-width: 768px) and (max-width: 1190px) {
    .loc_popup,
    .loc_popup_after {
      top: 70px;
    }
  }
</style><div class="pop_loc_outer">
  <div class="pop_over_lay"></div>

  <!-- ── Address list (logged-in users with saved addresses) ── -->
  <div class="loc_popup_after">
    <div class="loc_popup_header">
      <h2>Select Delivery Address</h2>
      <div class="loc_cross">
        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/close_a4702de6-0990-4fb2-9192-2293948ff946.png?v=1782281015" alt="Close">
      </div>
    </div>

    <div class="locations_account">
      <div class="loc_all_address">
        <div class="loc_addnew">
          <div class="loc_pin" id="loc_pin_switch">
            <svg xmlns="http://www.w3.org/2000/svg" width="9" height="12" viewBox="0 0 9 12" fill="none">
              <path d="M3.12477 5.51653C3.49336 5.86055 3.98843 6.05 4.5 6.05C4.75379 6.05 5.0056 6.00337 5.24123 5.91227C5.47689 5.82117 5.69252 5.68706 5.87523 5.51653C6.058 5.34595 6.20436 5.14212 6.30472 4.916C6.4051 4.68981 6.45714 4.44643 6.45714 4.2C6.45714 3.70125 6.24464 3.22825 5.87523 2.88347C5.50664 2.53945 5.01157 2.35 4.5 2.35C3.98843 2.35 3.49336 2.53945 3.12477 2.88347C2.75536 3.22825 2.54286 3.70125 2.54286 4.2C2.54286 4.69875 2.75536 5.17175 3.12477 5.51653ZM4.5 11.4872C4.38488 11.3614 4.23514 11.1948 4.06099 10.9946C3.64385 10.5148 3.08835 9.84355 2.53365 9.0762C1.97816 8.30779 1.42836 7.44975 1.01866 6.5962C0.606503 5.73755 0.35 4.91165 0.35 4.2C0.35 3.18701 0.78093 2.2102 1.55683 1.48602C2.33355 0.761085 3.39186 0.35 4.5 0.35C5.60814 0.35 6.66645 0.761085 7.44317 1.48602C8.21907 2.2102 8.65 3.18701 8.65 4.2C8.65 4.91165 8.3935 5.73755 7.98134 6.5962C7.57164 7.44975 7.02184 8.30779 6.46635 9.0762C5.91165 9.84355 5.35615 10.5148 4.93901 10.9946C4.76486 11.1948 4.61512 11.3614 4.5 11.4872Z" stroke="#FF6D1F" stroke-width="0.7"></path>
            </svg>
            Enter pin code
          </div>
        </div>
      </div>

      

    </div>
  </div>

  <!-- ── Pincode popup (shown for all users by default) ── -->
  <div class="loc_popup">
    <div class="loc_cross">
      <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/close_a4702de6-0990-4fb2-9192-2293948ff946.png?v=1782281015" alt="Close">
    </div>

    <p class="loc_desc">Check product availability and delivery timelines for your location, or find your nearest store.</p>

    <div class="loc_form">
      <svg xmlns="http://www.w3.org/2000/svg" width="9" height="12" viewBox="0 0 9 12" fill="none">
        <path d="M4.5 5.7C4.07376 5.7 3.66498 5.54197 3.36358 5.26066C3.06218 4.97936 2.89286 4.59783 2.89286 4.2C2.89286 3.80218 3.06218 3.42064 3.36358 3.13934C3.66498 2.85804 4.07376 2.7 4.5 2.7C4.92624 2.7 5.33502 2.85804 5.63642 3.13934C5.93782 3.42064 6.10714 3.80218 6.10714 4.2C6.10714 4.39698 6.06557 4.59204 5.98481 4.77403C5.90404 4.95601 5.78566 5.12137 5.63642 5.26066C5.48718 5.39995 5.31001 5.51044 5.11503 5.58582C4.92004 5.6612 4.71105 5.7 4.5 5.7ZM4.5 0C3.30653 0 2.16193 0.442499 1.31802 1.23015C0.474106 2.0178 0 3.08609 0 4.2C0 7.35 4.5 12 4.5 12C4.5 12 9 7.35 9 4.2C9 3.08609 8.52589 2.0178 7.68198 1.23015C6.83807 0.442499 5.69347 0 4.5 0Z" fill="#FF6D1F"></path>
      </svg>
      <input type="number" placeholder="Enter pin code" id="loc_pin_input">
      <button type="button" id="loc_save_btn">Save</button>
    </div>
    <p class="loc_error" id="loc_pin_error">Please enter a valid pin code</p>

    <!-- Back button: only shown for logged-in users -->
    
  </div>

</div><script>
(function () {
  var isCustomer  = null ? true : false;

  var outer       = document.querySelector('.pop_loc_outer');
  var overlay     = document.querySelector('.pop_over_lay');
  var locPopup    = document.querySelector('.loc_popup');
  var locAfter    = document.querySelector('.loc_popup_after');
  var pinInput    = document.getElementById('loc_pin_input');
  var saveBtn     = document.getElementById('loc_save_btn');
  var pinError    = document.getElementById('loc_pin_error');
  var backLink    = document.getElementById('loc_back_link');   // null for guests
  var pinSwitch   = document.getElementById('loc_pin_switch');  // "Enter pin code" in address list

  /* ── helpers ── */
  function openPinPopup() {
    locPopup.style.display  = 'block';
    locAfter.style.display  = 'none';
    outer.style.display     = 'block';
    if (backLink) backLink.style.display = 'block';
    if (pinInput) pinInput.focus();
    \$("body").addClass("Hide_loc_scroll");
  }

  function openAddressPopup() {
    locAfter.style.display  = 'block';
    locPopup.style.display  = 'none';
    outer.style.display     = 'block';
  }

  function closeAll() {
    outer.style.display     = 'none';
    locPopup.style.display  = 'none';
    locAfter.style.display  = 'none';
    if (pinError) pinError.style.display = 'none';
    \$("body").removeClass("Hide_loc_scroll");
  }

  /* ── auto-open once per session only ── */
  if (!sessionStorage.getItem('loc_popup_seen')) {
    sessionStorage.setItem('loc_popup_seen', '1');
    setTimeout(function () {
      openPinPopup();
    }, 500);
  }

  /* ── header location click: toggle open/close ── */
  document.querySelectorAll(
    '.h_location_withoutuser, .h_location_user, .h_location, .mob_loc_change'
  ).forEach(function (el) {
    el.addEventListener('click', function () {
      if (outer.style.display === 'block') {
        closeAll();
      } else {
        if (isCustomer) {
          openAddressPopup();
        } else {
          openPinPopup();
        }
      }
    });
  });

  /* ── "Enter pin code" link inside address list ── */
  if (pinSwitch) {
    pinSwitch.addEventListener('click', function () {
      openPinPopup();
    });
  }

  /* ── Back button (logged-in only) → go to address list ── */
  if (backLink) {
    backLink.addEventListener('click', function () {
      if (pinError) pinError.style.display = 'none';
      if (pinInput) pinInput.value = '';
      openAddressPopup();
    });
  }

  /* ── Save pincode ── */
  function handleSave() {
    var val = pinInput ? pinInput.value.trim() : '';
    if (!val || val.length < 5 || val.length > 6 || isNaN(val)) {
      if (pinError) pinError.style.display = 'block';
      return;
    }
    if (pinError) pinError.style.display = 'none';

    window.sessionStorage.setItem('DTL_pin', val);
    var locEl = document.querySelector('.h_location #usr_location');
    var mobEl = document.querySelector('.mob_location p');
    if (locEl) { locEl.innerHTML = val; locEl.setAttribute('data-location', val); }
    if (mobEl) { mobEl.innerHTML = 'Delivering to ' + val; mobEl.setAttribute('data-location', val); }

    setTimeout(function () { location.reload(); }, 500);
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', handleSave);
  }

  if (pinInput) {
    pinInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleSave();
    });
  }

  /* ── Address card click → select & save zip ── */
  document.querySelectorAll('.loc_addresses').forEach(function (card) {
    card.addEventListener('click', function () {
      document.querySelectorAll('.loc_addresses').forEach(function (c) {
        c.classList.remove('loc_r_active');
      });
      card.classList.add('loc_r_active');
      var adsZip = card.getAttribute('data-zip');
      window.sessionStorage.setItem('DTL_pin', adsZip);
      var locEl = document.querySelector('.h_location #usr_location');
      var mobEl = document.querySelector('.mob_location p');
      if (locEl) { locEl.innerHTML = adsZip; locEl.setAttribute('data-location', adsZip); }
      if (mobEl) { mobEl.innerHTML = 'Delivering to ' + adsZip; mobEl.setAttribute('data-location', adsZip); }
      setTimeout(function () {
        closeAll();
        location.reload();
      }, 1000);
    });
  });

  /* ── Close on overlay or any cross click ── */
  if (overlay) {
    overlay.addEventListener('click', closeAll);
  }
  document.querySelectorAll('.loc_cross').forEach(function (cross) {
    cross.addEventListener('click', closeAll);
  });

})();
</script><script src="//headsupfortails.com/cdn/shop/t/937/assets/CustomJs.js?v=152155258900128861821782735767"></script><script>
      \$('document').ready(function(){
        \$("#whatsapp-message").click(function(){

          if(\$(this).hasClass('ct_icon')){
            \$('body').removeClass('ct_fixed');
            \$("#whatsapp-message").removeClass('ct_icon');
        	\$('.ct_overlay').hide();
          	\$('.ct_popup').hide();
          }else{
          	\$('body').addClass('ct_fixed');
          	\$(this).addClass('ct_icon');
        	\$('.ct_overlay').show();
          	\$('.ct_popup').show();
          }
        })

        \$(".ct_overlay").click(function(){
          	 \$('body').removeClass('ct_fixed');
          	\$("#whatsapp-message").removeClass('ct_icon');
        	\$('.ct_overlay').hide();
          	\$('.ct_popup').hide();
        })
      })
    </script><script>
/**
 * Swiper 8.4.2
 * Most modern mobile touch slider and framework with hardware accelerated transitions
 * https://swiperjs.com
 *
 * Copyright 2014-2022 Vladimir Kharlampidi
 *
 * Released under the MIT License
 *
 * Released on: September 15, 2022
 */

!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).Swiper=t()}(this,(function(){"use strict";function e(e){return null!==e&&"object"==typeof e&&"constructor"in e&&e.constructor===Object}function t(s,a){void 0===s&&(s={}),void 0===a&&(a={}),Object.keys(a).forEach((i=>{void 0===s[i]?s[i]=a[i]:e(a[i])&&e(s[i])&&Object.keys(a[i]).length>0&&t(s[i],a[i])}))}const s={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector:()=>null,querySelectorAll:()=>[],getElementById:()=>null,createEvent:()=>({initEvent(){}}),createElement:()=>({children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName:()=>[]}),createElementNS:()=>({}),importNode:()=>null,location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function a(){const e="undefined"!=typeof document?document:{};return t(e,s),e}const i={document:s,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle:()=>({getPropertyValue:()=>""}),Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia:()=>({}),requestAnimationFrame:e=>"undefined"==typeof setTimeout?(e(),null):setTimeout(e,0),cancelAnimationFrame(e){"undefined"!=typeof setTimeout&&clearTimeout(e)}};function r(){const e="undefined"!=typeof window?window:{};return t(e,i),e}class n extends Array{constructor(e){"number"==typeof e?super(e):(super(...e||[]),function(e){const t=e.__proto__;Object.defineProperty(e,"__proto__",{get:()=>t,set(e){t.__proto__=e}})}(this))}}function l(e){void 0===e&&(e=[]);const t=[];return e.forEach((e=>{Array.isArray(e)?t.push(...l(e)):t.push(e)})),t}function o(e,t){return Array.prototype.filter.call(e,t)}function d(e,t){const s=r(),i=a();let l=[];if(!t&&e instanceof n)return e;if(!e)return new n(l);if("string"==typeof e){const s=e.trim();if(s.indexOf("<")>=0&&s.indexOf(">")>=0){let e="div";0===s.indexOf("<li")&&(e="ul"),0===s.indexOf("<tr")&&(e="tbody"),0!==s.indexOf("<td")&&0!==s.indexOf("<th")||(e="tr"),0===s.indexOf("<tbody")&&(e="table"),0===s.indexOf("<option")&&(e="select");const t=i.createElement(e);t.innerHTML=s;for(let e=0;e<t.childNodes.length;e+=1)l.push(t.childNodes[e])}else l=function(e,t){if("string"!=typeof e)return[e];const s=[],a=t.querySelectorAll(e);for(let e=0;e<a.length;e+=1)s.push(a[e]);return s}(e.trim(),t||i)}else if(e.nodeType||e===s||e===i)l.push(e);else if(Array.isArray(e)){if(e instanceof n)return e;l=e}return new n(function(e){const t=[];for(let s=0;s<e.length;s+=1)-1===t.indexOf(e[s])&&t.push(e[s]);return t}(l))}d.fn=n.prototype;const c={addClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return this.forEach((e=>{e.classList.add(...a)})),this},removeClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return this.forEach((e=>{e.classList.remove(...a)})),this},hasClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));return o(this,(e=>a.filter((t=>e.classList.contains(t))).length>0)).length>0},toggleClass:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];const a=l(t.map((e=>e.split(" "))));this.forEach((e=>{a.forEach((t=>{e.classList.toggle(t)}))}))},attr:function(e,t){if(1===arguments.length&&"string"==typeof e)return this[0]?this[0].getAttribute(e):void 0;for(let s=0;s<this.length;s+=1)if(2===arguments.length)this[s].setAttribute(e,t);else for(const t in e)this[s][t]=e[t],this[s].setAttribute(t,e[t]);return this},removeAttr:function(e){for(let t=0;t<this.length;t+=1)this[t].removeAttribute(e);return this},transform:function(e){for(let t=0;t<this.length;t+=1)this[t].style.transform=e;return this},transition:function(e){for(let t=0;t<this.length;t+=1)this[t].style.transitionDuration="string"!=typeof e?\`\${e}ms\`:e;return this},on:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];let[a,i,r,n]=t;function l(e){const t=e.target;if(!t)return;const s=e.target.dom7EventData||[];if(s.indexOf(e)<0&&s.unshift(e),d(t).is(i))r.apply(t,s);else{const e=d(t).parents();for(let t=0;t<e.length;t+=1)d(e[t]).is(i)&&r.apply(e[t],s)}}function o(e){const t=e&&e.target&&e.target.dom7EventData||[];t.indexOf(e)<0&&t.unshift(e),r.apply(this,t)}"function"==typeof t[1]&&([a,r,n]=t,i=void 0),n||(n=!1);const c=a.split(" ");let p;for(let e=0;e<this.length;e+=1){const t=this[e];if(i)for(p=0;p<c.length;p+=1){const e=c[p];t.dom7LiveListeners||(t.dom7LiveListeners={}),t.dom7LiveListeners[e]||(t.dom7LiveListeners[e]=[]),t.dom7LiveListeners[e].push({listener:r,proxyListener:l}),t.addEventListener(e,l,n)}else for(p=0;p<c.length;p+=1){const e=c[p];t.dom7Listeners||(t.dom7Listeners={}),t.dom7Listeners[e]||(t.dom7Listeners[e]=[]),t.dom7Listeners[e].push({listener:r,proxyListener:o}),t.addEventListener(e,o,n)}}return this},off:function(){for(var e=arguments.length,t=new Array(e),s=0;s<e;s++)t[s]=arguments[s];let[a,i,r,n]=t;"function"==typeof t[1]&&([a,r,n]=t,i=void 0),n||(n=!1);const l=a.split(" ");for(let e=0;e<l.length;e+=1){const t=l[e];for(let e=0;e<this.length;e+=1){const s=this[e];let a;if(!i&&s.dom7Listeners?a=s.dom7Listeners[t]:i&&s.dom7LiveListeners&&(a=s.dom7LiveListeners[t]),a&&a.length)for(let e=a.length-1;e>=0;e-=1){const i=a[e];r&&i.listener===r||r&&i.listener&&i.listener.dom7proxy&&i.listener.dom7proxy===r?(s.removeEventListener(t,i.proxyListener,n),a.splice(e,1)):r||(s.removeEventListener(t,i.proxyListener,n),a.splice(e,1))}}}return this},trigger:function(){const e=r();for(var t=arguments.length,s=new Array(t),a=0;a<t;a++)s[a]=arguments[a];const i=s[0].split(" "),n=s[1];for(let t=0;t<i.length;t+=1){const a=i[t];for(let t=0;t<this.length;t+=1){const i=this[t];if(e.CustomEvent){const t=new e.CustomEvent(a,{detail:n,bubbles:!0,cancelable:!0});i.dom7EventData=s.filter(((e,t)=>t>0)),i.dispatchEvent(t),i.dom7EventData=[],delete i.dom7EventData}}}return this},transitionEnd:function(e){const t=this;return e&&t.on("transitionend",(function s(a){a.target===this&&(e.call(this,a),t.off("transitionend",s))})),this},outerWidth:function(e){if(this.length>0){if(e){const e=this.styles();return this[0].offsetWidth+parseFloat(e.getPropertyValue("margin-right"))+parseFloat(e.getPropertyValue("margin-left"))}return this[0].offsetWidth}return null},outerHeight:function(e){if(this.length>0){if(e){const e=this.styles();return this[0].offsetHeight+parseFloat(e.getPropertyValue("margin-top"))+parseFloat(e.getPropertyValue("margin-bottom"))}return this[0].offsetHeight}return null},styles:function(){const e=r();return this[0]?e.getComputedStyle(this[0],null):{}},offset:function(){if(this.length>0){const e=r(),t=a(),s=this[0],i=s.getBoundingClientRect(),n=t.body,l=s.clientTop||n.clientTop||0,o=s.clientLeft||n.clientLeft||0,d=s===e?e.scrollY:s.scrollTop,c=s===e?e.scrollX:s.scrollLeft;return{top:i.top+d-l,left:i.left+c-o}}return null},css:function(e,t){const s=r();let a;if(1===arguments.length){if("string"!=typeof e){for(a=0;a<this.length;a+=1)for(const t in e)this[a].style[t]=e[t];return this}if(this[0])return s.getComputedStyle(this[0],null).getPropertyValue(e)}if(2===arguments.length&&"string"==typeof e){for(a=0;a<this.length;a+=1)this[a].style[e]=t;return this}return this},each:function(e){return e?(this.forEach(((t,s)=>{e.apply(t,[t,s])})),this):this},html:function(e){if(void 0===e)return this[0]?this[0].innerHTML:null;for(let t=0;t<this.length;t+=1)this[t].innerHTML=e;return this},text:function(e){if(void 0===e)return this[0]?this[0].textContent.trim():null;for(let t=0;t<this.length;t+=1)this[t].textContent=e;return this},is:function(e){const t=r(),s=a(),i=this[0];let l,o;if(!i||void 0===e)return!1;if("string"==typeof e){if(i.matches)return i.matches(e);if(i.webkitMatchesSelector)return i.webkitMatchesSelector(e);if(i.msMatchesSelector)return i.msMatchesSelector(e);for(l=d(e),o=0;o<l.length;o+=1)if(l[o]===i)return!0;return!1}if(e===s)return i===s;if(e===t)return i===t;if(e.nodeType||e instanceof n){for(l=e.nodeType?[e]:e,o=0;o<l.length;o+=1)if(l[o]===i)return!0;return!1}return!1},index:function(){let e,t=this[0];if(t){for(e=0;null!==(t=t.previousSibling);)1===t.nodeType&&(e+=1);return e}},eq:function(e){if(void 0===e)return this;const t=this.length;if(e>t-1)return d([]);if(e<0){const s=t+e;return d(s<0?[]:[this[s]])}return d([this[e]])},append:function(){let e;const t=a();for(let s=0;s<arguments.length;s+=1){e=s<0||arguments.length<=s?void 0:arguments[s];for(let s=0;s<this.length;s+=1)if("string"==typeof e){const a=t.createElement("div");for(a.innerHTML=e;a.firstChild;)this[s].appendChild(a.firstChild)}else if(e instanceof n)for(let t=0;t<e.length;t+=1)this[s].appendChild(e[t]);else this[s].appendChild(e)}return this},prepend:function(e){const t=a();let s,i;for(s=0;s<this.length;s+=1)if("string"==typeof e){const a=t.createElement("div");for(a.innerHTML=e,i=a.childNodes.length-1;i>=0;i-=1)this[s].insertBefore(a.childNodes[i],this[s].childNodes[0])}else if(e instanceof n)for(i=0;i<e.length;i+=1)this[s].insertBefore(e[i],this[s].childNodes[0]);else this[s].insertBefore(e,this[s].childNodes[0]);return this},next:function(e){return this.length>0?e?this[0].nextElementSibling&&d(this[0].nextElementSibling).is(e)?d([this[0].nextElementSibling]):d([]):this[0].nextElementSibling?d([this[0].nextElementSibling]):d([]):d([])},nextAll:function(e){const t=[];let s=this[0];if(!s)return d([]);for(;s.nextElementSibling;){const a=s.nextElementSibling;e?d(a).is(e)&&t.push(a):t.push(a),s=a}return d(t)},prev:function(e){if(this.length>0){const t=this[0];return e?t.previousElementSibling&&d(t.previousElementSibling).is(e)?d([t.previousElementSibling]):d([]):t.previousElementSibling?d([t.previousElementSibling]):d([])}return d([])},prevAll:function(e){const t=[];let s=this[0];if(!s)return d([]);for(;s.previousElementSibling;){const a=s.previousElementSibling;e?d(a).is(e)&&t.push(a):t.push(a),s=a}return d(t)},parent:function(e){const t=[];for(let s=0;s<this.length;s+=1)null!==this[s].parentNode&&(e?d(this[s].parentNode).is(e)&&t.push(this[s].parentNode):t.push(this[s].parentNode));return d(t)},parents:function(e){const t=[];for(let s=0;s<this.length;s+=1){let a=this[s].parentNode;for(;a;)e?d(a).is(e)&&t.push(a):t.push(a),a=a.parentNode}return d(t)},closest:function(e){let t=this;return void 0===e?d([]):(t.is(e)||(t=t.parents(e).eq(0)),t)},find:function(e){const t=[];for(let s=0;s<this.length;s+=1){const a=this[s].querySelectorAll(e);for(let e=0;e<a.length;e+=1)t.push(a[e])}return d(t)},children:function(e){const t=[];for(let s=0;s<this.length;s+=1){const a=this[s].children;for(let s=0;s<a.length;s+=1)e&&!d(a[s]).is(e)||t.push(a[s])}return d(t)},filter:function(e){return d(o(this,e))},remove:function(){for(let e=0;e<this.length;e+=1)this[e].parentNode&&this[e].parentNode.removeChild(this[e]);return this}};function p(e,t){return void 0===t&&(t=0),setTimeout(e,t)}function u(){return Date.now()}function h(e,t){void 0===t&&(t="x");const s=r();let a,i,n;const l=function(e){const t=r();let s;return t.getComputedStyle&&(s=t.getComputedStyle(e,null)),!s&&e.currentStyle&&(s=e.currentStyle),s||(s=e.style),s}(e);return s.WebKitCSSMatrix?(i=l.transform||l.webkitTransform,i.split(",").length>6&&(i=i.split(", ").map((e=>e.replace(",","."))).join(", ")),n=new s.WebKitCSSMatrix("none"===i?"":i)):(n=l.MozTransform||l.OTransform||l.MsTransform||l.msTransform||l.transform||l.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),a=n.toString().split(",")),"x"===t&&(i=s.WebKitCSSMatrix?n.m41:16===a.length?parseFloat(a[12]):parseFloat(a[4])),"y"===t&&(i=s.WebKitCSSMatrix?n.m42:16===a.length?parseFloat(a[13]):parseFloat(a[5])),i||0}function m(e){return"object"==typeof e&&null!==e&&e.constructor&&"Object"===Object.prototype.toString.call(e).slice(8,-1)}function f(e){return"undefined"!=typeof window&&void 0!==window.HTMLElement?e instanceof HTMLElement:e&&(1===e.nodeType||11===e.nodeType)}function g(){const e=Object(arguments.length<=0?void 0:arguments[0]),t=["__proto__","constructor","prototype"];for(let s=1;s<arguments.length;s+=1){const a=s<0||arguments.length<=s?void 0:arguments[s];if(null!=a&&!f(a)){const s=Object.keys(Object(a)).filter((e=>t.indexOf(e)<0));for(let t=0,i=s.length;t<i;t+=1){const i=s[t],r=Object.getOwnPropertyDescriptor(a,i);void 0!==r&&r.enumerable&&(m(e[i])&&m(a[i])?a[i].__swiper__?e[i]=a[i]:g(e[i],a[i]):!m(e[i])&&m(a[i])?(e[i]={},a[i].__swiper__?e[i]=a[i]:g(e[i],a[i])):e[i]=a[i])}}}return e}function v(e,t,s){e.style.setProperty(t,s)}function w(e){let{swiper:t,targetPosition:s,side:a}=e;const i=r(),n=-t.translate;let l,o=null;const d=t.params.speed;t.wrapperEl.style.scrollSnapType="none",i.cancelAnimationFrame(t.cssModeFrameID);const c=s>n?"next":"prev",p=(e,t)=>"next"===c&&e>=t||"prev"===c&&e<=t,u=()=>{l=(new Date).getTime(),null===o&&(o=l);const e=Math.max(Math.min((l-o)/d,1),0),r=.5-Math.cos(e*Math.PI)/2;let c=n+r*(s-n);if(p(c,s)&&(c=s),t.wrapperEl.scrollTo({[a]:c}),p(c,s))return t.wrapperEl.style.overflow="hidden",t.wrapperEl.style.scrollSnapType="",setTimeout((()=>{t.wrapperEl.style.overflow="",t.wrapperEl.scrollTo({[a]:c})})),void i.cancelAnimationFrame(t.cssModeFrameID);t.cssModeFrameID=i.requestAnimationFrame(u)};u()}let b,x,y;function E(){return b||(b=function(){const e=r(),t=a();return{smoothScroll:t.documentElement&&"scrollBehavior"in t.documentElement.style,touch:!!("ontouchstart"in e||e.DocumentTouch&&t instanceof e.DocumentTouch),passiveListener:function(){let t=!1;try{const s=Object.defineProperty({},"passive",{get(){t=!0}});e.addEventListener("testPassiveListener",null,s)}catch(e){}return t}(),gestures:"ongesturestart"in e}}()),b}function C(e){return void 0===e&&(e={}),x||(x=function(e){let{userAgent:t}=void 0===e?{}:e;const s=E(),a=r(),i=a.navigator.platform,n=t||a.navigator.userAgent,l={ios:!1,android:!1},o=a.screen.width,d=a.screen.height,c=n.match(/(Android);?[\\s\\/]+([\\d.]+)?/);let p=n.match(/(iPad).*OS\\s([\\d_]+)/);const u=n.match(/(iPod)(.*OS\\s([\\d_]+))?/),h=!p&&n.match(/(iPhone\\sOS|iOS)\\s([\\d_]+)/),m="Win32"===i;let f="MacIntel"===i;return!p&&f&&s.touch&&["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"].indexOf(\`\${o}x\${d}\`)>=0&&(p=n.match(/(Version)\\/([\\d.]+)/),p||(p=[0,1,"13_0_0"]),f=!1),c&&!m&&(l.os="android",l.android=!0),(p||h||u)&&(l.os="ios",l.ios=!0),l}(e)),x}function T(){return y||(y=function(){const e=r();return{isSafari:function(){const t=e.navigator.userAgent.toLowerCase();return t.indexOf("safari")>=0&&t.indexOf("chrome")<0&&t.indexOf("android")<0}(),isWebView:/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent)}}()),y}Object.keys(c).forEach((e=>{Object.defineProperty(d.fn,e,{value:c[e],writable:!0})}));var \$={on(e,t,s){const a=this;if(!a.eventsListeners||a.destroyed)return a;if("function"!=typeof t)return a;const i=s?"unshift":"push";return e.split(" ").forEach((e=>{a.eventsListeners[e]||(a.eventsListeners[e]=[]),a.eventsListeners[e][i](t)})),a},once(e,t,s){const a=this;if(!a.eventsListeners||a.destroyed)return a;if("function"!=typeof t)return a;function i(){a.off(e,i),i.__emitterProxy&&delete i.__emitterProxy;for(var s=arguments.length,r=new Array(s),n=0;n<s;n++)r[n]=arguments[n];t.apply(a,r)}return i.__emitterProxy=t,a.on(e,i,s)},onAny(e,t){const s=this;if(!s.eventsListeners||s.destroyed)return s;if("function"!=typeof e)return s;const a=t?"unshift":"push";return s.eventsAnyListeners.indexOf(e)<0&&s.eventsAnyListeners[a](e),s},offAny(e){const t=this;if(!t.eventsListeners||t.destroyed)return t;if(!t.eventsAnyListeners)return t;const s=t.eventsAnyListeners.indexOf(e);return s>=0&&t.eventsAnyListeners.splice(s,1),t},off(e,t){const s=this;return!s.eventsListeners||s.destroyed?s:s.eventsListeners?(e.split(" ").forEach((e=>{void 0===t?s.eventsListeners[e]=[]:s.eventsListeners[e]&&s.eventsListeners[e].forEach(((a,i)=>{(a===t||a.__emitterProxy&&a.__emitterProxy===t)&&s.eventsListeners[e].splice(i,1)}))})),s):s},emit(){const e=this;if(!e.eventsListeners||e.destroyed)return e;if(!e.eventsListeners)return e;let t,s,a;for(var i=arguments.length,r=new Array(i),n=0;n<i;n++)r[n]=arguments[n];"string"==typeof r[0]||Array.isArray(r[0])?(t=r[0],s=r.slice(1,r.length),a=e):(t=r[0].events,s=r[0].data,a=r[0].context||e),s.unshift(a);return(Array.isArray(t)?t:t.split(" ")).forEach((t=>{e.eventsAnyListeners&&e.eventsAnyListeners.length&&e.eventsAnyListeners.forEach((e=>{e.apply(a,[t,...s])})),e.eventsListeners&&e.eventsListeners[t]&&e.eventsListeners[t].forEach((e=>{e.apply(a,s)}))})),e}};var S={updateSize:function(){const e=this;let t,s;const a=e.\$el;t=void 0!==e.params.width&&null!==e.params.width?e.params.width:a[0].clientWidth,s=void 0!==e.params.height&&null!==e.params.height?e.params.height:a[0].clientHeight,0===t&&e.isHorizontal()||0===s&&e.isVertical()||(t=t-parseInt(a.css("padding-left")||0,10)-parseInt(a.css("padding-right")||0,10),s=s-parseInt(a.css("padding-top")||0,10)-parseInt(a.css("padding-bottom")||0,10),Number.isNaN(t)&&(t=0),Number.isNaN(s)&&(s=0),Object.assign(e,{width:t,height:s,size:e.isHorizontal()?t:s}))},updateSlides:function(){const e=this;function t(t){return e.isHorizontal()?t:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[t]}function s(e,s){return parseFloat(e.getPropertyValue(t(s))||0)}const a=e.params,{\$wrapperEl:i,size:r,rtlTranslate:n,wrongRTL:l}=e,o=e.virtual&&a.virtual.enabled,d=o?e.virtual.slides.length:e.slides.length,c=i.children(\`.\${e.params.slideClass}\`),p=o?e.virtual.slides.length:c.length;let u=[];const h=[],m=[];let f=a.slidesOffsetBefore;"function"==typeof f&&(f=a.slidesOffsetBefore.call(e));let g=a.slidesOffsetAfter;"function"==typeof g&&(g=a.slidesOffsetAfter.call(e));const w=e.snapGrid.length,b=e.slidesGrid.length;let x=a.spaceBetween,y=-f,E=0,C=0;if(void 0===r)return;"string"==typeof x&&x.indexOf("%")>=0&&(x=parseFloat(x.replace("%",""))/100*r),e.virtualSize=-x,n?c.css({marginLeft:"",marginBottom:"",marginTop:""}):c.css({marginRight:"",marginBottom:"",marginTop:""}),a.centeredSlides&&a.cssMode&&(v(e.wrapperEl,"--swiper-centered-offset-before",""),v(e.wrapperEl,"--swiper-centered-offset-after",""));const T=a.grid&&a.grid.rows>1&&e.grid;let \$;T&&e.grid.initSlides(p);const S="auto"===a.slidesPerView&&a.breakpoints&&Object.keys(a.breakpoints).filter((e=>void 0!==a.breakpoints[e].slidesPerView)).length>0;for(let i=0;i<p;i+=1){\$=0;const n=c.eq(i);if(T&&e.grid.updateSlide(i,n,p,t),"none"!==n.css("display")){if("auto"===a.slidesPerView){S&&(c[i].style[t("width")]="");const r=getComputedStyle(n[0]),l=n[0].style.transform,o=n[0].style.webkitTransform;if(l&&(n[0].style.transform="none"),o&&(n[0].style.webkitTransform="none"),a.roundLengths)\$=e.isHorizontal()?n.outerWidth(!0):n.outerHeight(!0);else{const e=s(r,"width"),t=s(r,"padding-left"),a=s(r,"padding-right"),i=s(r,"margin-left"),l=s(r,"margin-right"),o=r.getPropertyValue("box-sizing");if(o&&"border-box"===o)\$=e+i+l;else{const{clientWidth:s,offsetWidth:r}=n[0];\$=e+t+a+i+l+(r-s)}}l&&(n[0].style.transform=l),o&&(n[0].style.webkitTransform=o),a.roundLengths&&(\$=Math.floor(\$))}else \$=(r-(a.slidesPerView-1)*x)/a.slidesPerView,a.roundLengths&&(\$=Math.floor(\$)),c[i]&&(c[i].style[t("width")]=\`\${\$}px\`);c[i]&&(c[i].swiperSlideSize=\$),m.push(\$),a.centeredSlides?(y=y+\$/2+E/2+x,0===E&&0!==i&&(y=y-r/2-x),0===i&&(y=y-r/2-x),Math.abs(y)<.001&&(y=0),a.roundLengths&&(y=Math.floor(y)),C%a.slidesPerGroup==0&&u.push(y),h.push(y)):(a.roundLengths&&(y=Math.floor(y)),(C-Math.min(e.params.slidesPerGroupSkip,C))%e.params.slidesPerGroup==0&&u.push(y),h.push(y),y=y+\$+x),e.virtualSize+=\$+x,E=\$,C+=1}}if(e.virtualSize=Math.max(e.virtualSize,r)+g,n&&l&&("slide"===a.effect||"coverflow"===a.effect)&&i.css({width:\`\${e.virtualSize+a.spaceBetween}px\`}),a.setWrapperSize&&i.css({[t("width")]:\`\${e.virtualSize+a.spaceBetween}px\`}),T&&e.grid.updateWrapperSize(\$,u,t),!a.centeredSlides){const t=[];for(let s=0;s<u.length;s+=1){let i=u[s];a.roundLengths&&(i=Math.floor(i)),u[s]<=e.virtualSize-r&&t.push(i)}u=t,Math.floor(e.virtualSize-r)-Math.floor(u[u.length-1])>1&&u.push(e.virtualSize-r)}if(0===u.length&&(u=[0]),0!==a.spaceBetween){const s=e.isHorizontal()&&n?"marginLeft":t("marginRight");c.filter(((e,t)=>!a.cssMode||t!==c.length-1)).css({[s]:\`\${x}px\`})}if(a.centeredSlides&&a.centeredSlidesBounds){let e=0;m.forEach((t=>{e+=t+(a.spaceBetween?a.spaceBetween:0)})),e-=a.spaceBetween;const t=e-r;u=u.map((e=>e<0?-f:e>t?t+g:e))}if(a.centerInsufficientSlides){let e=0;if(m.forEach((t=>{e+=t+(a.spaceBetween?a.spaceBetween:0)})),e-=a.spaceBetween,e<r){const t=(r-e)/2;u.forEach(((e,s)=>{u[s]=e-t})),h.forEach(((e,s)=>{h[s]=e+t}))}}if(Object.assign(e,{slides:c,snapGrid:u,slidesGrid:h,slidesSizesGrid:m}),a.centeredSlides&&a.cssMode&&!a.centeredSlidesBounds){v(e.wrapperEl,"--swiper-centered-offset-before",-u[0]+"px"),v(e.wrapperEl,"--swiper-centered-offset-after",e.size/2-m[m.length-1]/2+"px");const t=-e.snapGrid[0],s=-e.slidesGrid[0];e.snapGrid=e.snapGrid.map((e=>e+t)),e.slidesGrid=e.slidesGrid.map((e=>e+s))}if(p!==d&&e.emit("slidesLengthChange"),u.length!==w&&(e.params.watchOverflow&&e.checkOverflow(),e.emit("snapGridLengthChange")),h.length!==b&&e.emit("slidesGridLengthChange"),a.watchSlidesProgress&&e.updateSlidesOffset(),!(o||a.cssMode||"slide"!==a.effect&&"fade"!==a.effect)){const t=\`\${a.containerModifierClass}backface-hidden\`,s=e.\$el.hasClass(t);p<=a.maxBackfaceHiddenSlides?s||e.\$el.addClass(t):s&&e.\$el.removeClass(t)}},updateAutoHeight:function(e){const t=this,s=[],a=t.virtual&&t.params.virtual.enabled;let i,r=0;"number"==typeof e?t.setTransition(e):!0===e&&t.setTransition(t.params.speed);const n=e=>a?t.slides.filter((t=>parseInt(t.getAttribute("data-swiper-slide-index"),10)===e))[0]:t.slides.eq(e)[0];if("auto"!==t.params.slidesPerView&&t.params.slidesPerView>1)if(t.params.centeredSlides)(t.visibleSlides||d([])).each((e=>{s.push(e)}));else for(i=0;i<Math.ceil(t.params.slidesPerView);i+=1){const e=t.activeIndex+i;if(e>t.slides.length&&!a)break;s.push(n(e))}else s.push(n(t.activeIndex));for(i=0;i<s.length;i+=1)if(void 0!==s[i]){const e=s[i].offsetHeight;r=e>r?e:r}(r||0===r)&&t.\$wrapperEl.css("height",\`\${r}px\`)},updateSlidesOffset:function(){const e=this,t=e.slides;for(let s=0;s<t.length;s+=1)t[s].swiperSlideOffset=e.isHorizontal()?t[s].offsetLeft:t[s].offsetTop},updateSlidesProgress:function(e){void 0===e&&(e=this&&this.translate||0);const t=this,s=t.params,{slides:a,rtlTranslate:i,snapGrid:r}=t;if(0===a.length)return;void 0===a[0].swiperSlideOffset&&t.updateSlidesOffset();let n=-e;i&&(n=e),a.removeClass(s.slideVisibleClass),t.visibleSlidesIndexes=[],t.visibleSlides=[];for(let e=0;e<a.length;e+=1){const l=a[e];let o=l.swiperSlideOffset;s.cssMode&&s.centeredSlides&&(o-=a[0].swiperSlideOffset);const d=(n+(s.centeredSlides?t.minTranslate():0)-o)/(l.swiperSlideSize+s.spaceBetween),c=(n-r[0]+(s.centeredSlides?t.minTranslate():0)-o)/(l.swiperSlideSize+s.spaceBetween),p=-(n-o),u=p+t.slidesSizesGrid[e];(p>=0&&p<t.size-1||u>1&&u<=t.size||p<=0&&u>=t.size)&&(t.visibleSlides.push(l),t.visibleSlidesIndexes.push(e),a.eq(e).addClass(s.slideVisibleClass)),l.progress=i?-d:d,l.originalProgress=i?-c:c}t.visibleSlides=d(t.visibleSlides)},updateProgress:function(e){const t=this;if(void 0===e){const s=t.rtlTranslate?-1:1;e=t&&t.translate&&t.translate*s||0}const s=t.params,a=t.maxTranslate()-t.minTranslate();let{progress:i,isBeginning:r,isEnd:n}=t;const l=r,o=n;0===a?(i=0,r=!0,n=!0):(i=(e-t.minTranslate())/a,r=i<=0,n=i>=1),Object.assign(t,{progress:i,isBeginning:r,isEnd:n}),(s.watchSlidesProgress||s.centeredSlides&&s.autoHeight)&&t.updateSlidesProgress(e),r&&!l&&t.emit("reachBeginning toEdge"),n&&!o&&t.emit("reachEnd toEdge"),(l&&!r||o&&!n)&&t.emit("fromEdge"),t.emit("progress",i)},updateSlidesClasses:function(){const e=this,{slides:t,params:s,\$wrapperEl:a,activeIndex:i,realIndex:r}=e,n=e.virtual&&s.virtual.enabled;let l;t.removeClass(\`\${s.slideActiveClass} \${s.slideNextClass} \${s.slidePrevClass} \${s.slideDuplicateActiveClass} \${s.slideDuplicateNextClass} \${s.slideDuplicatePrevClass}\`),l=n?e.\$wrapperEl.find(\`.\${s.slideClass}[data-swiper-slide-index="\${i}"]\`):t.eq(i),l.addClass(s.slideActiveClass),s.loop&&(l.hasClass(s.slideDuplicateClass)?a.children(\`.\${s.slideClass}:not(.\${s.slideDuplicateClass})[data-swiper-slide-index="\${r}"]\`).addClass(s.slideDuplicateActiveClass):a.children(\`.\${s.slideClass}.\${s.slideDuplicateClass}[data-swiper-slide-index="\${r}"]\`).addClass(s.slideDuplicateActiveClass));let o=l.nextAll(\`.\${s.slideClass}\`).eq(0).addClass(s.slideNextClass);s.loop&&0===o.length&&(o=t.eq(0),o.addClass(s.slideNextClass));let d=l.prevAll(\`.\${s.slideClass}\`).eq(0).addClass(s.slidePrevClass);s.loop&&0===d.length&&(d=t.eq(-1),d.addClass(s.slidePrevClass)),s.loop&&(o.hasClass(s.slideDuplicateClass)?a.children(\`.\${s.slideClass}:not(.\${s.slideDuplicateClass})[data-swiper-slide-index="\${o.attr("data-swiper-slide-index")}"]\`).addClass(s.slideDuplicateNextClass):a.children(\`.\${s.slideClass}.\${s.slideDuplicateClass}[data-swiper-slide-index="\${o.attr("data-swiper-slide-index")}"]\`).addClass(s.slideDuplicateNextClass),d.hasClass(s.slideDuplicateClass)?a.children(\`.\${s.slideClass}:not(.\${s.slideDuplicateClass})[data-swiper-slide-index="\${d.attr("data-swiper-slide-index")}"]\`).addClass(s.slideDuplicatePrevClass):a.children(\`.\${s.slideClass}.\${s.slideDuplicateClass}[data-swiper-slide-index="\${d.attr("data-swiper-slide-index")}"]\`).addClass(s.slideDuplicatePrevClass)),e.emitSlidesClasses()},updateActiveIndex:function(e){const t=this,s=t.rtlTranslate?t.translate:-t.translate,{slidesGrid:a,snapGrid:i,params:r,activeIndex:n,realIndex:l,snapIndex:o}=t;let d,c=e;if(void 0===c){for(let e=0;e<a.length;e+=1)void 0!==a[e+1]?s>=a[e]&&s<a[e+1]-(a[e+1]-a[e])/2?c=e:s>=a[e]&&s<a[e+1]&&(c=e+1):s>=a[e]&&(c=e);r.normalizeSlideIndex&&(c<0||void 0===c)&&(c=0)}if(i.indexOf(s)>=0)d=i.indexOf(s);else{const e=Math.min(r.slidesPerGroupSkip,c);d=e+Math.floor((c-e)/r.slidesPerGroup)}if(d>=i.length&&(d=i.length-1),c===n)return void(d!==o&&(t.snapIndex=d,t.emit("snapIndexChange")));const p=parseInt(t.slides.eq(c).attr("data-swiper-slide-index")||c,10);Object.assign(t,{snapIndex:d,realIndex:p,previousIndex:n,activeIndex:c}),t.emit("activeIndexChange"),t.emit("snapIndexChange"),l!==p&&t.emit("realIndexChange"),(t.initialized||t.params.runCallbacksOnInit)&&t.emit("slideChange")},updateClickedSlide:function(e){const t=this,s=t.params,a=d(e).closest(\`.\${s.slideClass}\`)[0];let i,r=!1;if(a)for(let e=0;e<t.slides.length;e+=1)if(t.slides[e]===a){r=!0,i=e;break}if(!a||!r)return t.clickedSlide=void 0,void(t.clickedIndex=void 0);t.clickedSlide=a,t.virtual&&t.params.virtual.enabled?t.clickedIndex=parseInt(d(a).attr("data-swiper-slide-index"),10):t.clickedIndex=i,s.slideToClickedSlide&&void 0!==t.clickedIndex&&t.clickedIndex!==t.activeIndex&&t.slideToClickedSlide()}};var M={getTranslate:function(e){void 0===e&&(e=this.isHorizontal()?"x":"y");const{params:t,rtlTranslate:s,translate:a,\$wrapperEl:i}=this;if(t.virtualTranslate)return s?-a:a;if(t.cssMode)return a;let r=h(i[0],e);return s&&(r=-r),r||0},setTranslate:function(e,t){const s=this,{rtlTranslate:a,params:i,\$wrapperEl:r,wrapperEl:n,progress:l}=s;let o,d=0,c=0;s.isHorizontal()?d=a?-e:e:c=e,i.roundLengths&&(d=Math.floor(d),c=Math.floor(c)),i.cssMode?n[s.isHorizontal()?"scrollLeft":"scrollTop"]=s.isHorizontal()?-d:-c:i.virtualTranslate||r.transform(\`translate3d(\${d}px, \${c}px, 0px)\`),s.previousTranslate=s.translate,s.translate=s.isHorizontal()?d:c;const p=s.maxTranslate()-s.minTranslate();o=0===p?0:(e-s.minTranslate())/p,o!==l&&s.updateProgress(e),s.emit("setTranslate",s.translate,t)},minTranslate:function(){return-this.snapGrid[0]},maxTranslate:function(){return-this.snapGrid[this.snapGrid.length-1]},translateTo:function(e,t,s,a,i){void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),void 0===a&&(a=!0);const r=this,{params:n,wrapperEl:l}=r;if(r.animating&&n.preventInteractionOnTransition)return!1;const o=r.minTranslate(),d=r.maxTranslate();let c;if(c=a&&e>o?o:a&&e<d?d:e,r.updateProgress(c),n.cssMode){const e=r.isHorizontal();if(0===t)l[e?"scrollLeft":"scrollTop"]=-c;else{if(!r.support.smoothScroll)return w({swiper:r,targetPosition:-c,side:e?"left":"top"}),!0;l.scrollTo({[e?"left":"top"]:-c,behavior:"smooth"})}return!0}return 0===t?(r.setTransition(0),r.setTranslate(c),s&&(r.emit("beforeTransitionStart",t,i),r.emit("transitionEnd"))):(r.setTransition(t),r.setTranslate(c),s&&(r.emit("beforeTransitionStart",t,i),r.emit("transitionStart")),r.animating||(r.animating=!0,r.onTranslateToWrapperTransitionEnd||(r.onTranslateToWrapperTransitionEnd=function(e){r&&!r.destroyed&&e.target===this&&(r.\$wrapperEl[0].removeEventListener("transitionend",r.onTranslateToWrapperTransitionEnd),r.\$wrapperEl[0].removeEventListener("webkitTransitionEnd",r.onTranslateToWrapperTransitionEnd),r.onTranslateToWrapperTransitionEnd=null,delete r.onTranslateToWrapperTransitionEnd,s&&r.emit("transitionEnd"))}),r.\$wrapperEl[0].addEventListener("transitionend",r.onTranslateToWrapperTransitionEnd),r.\$wrapperEl[0].addEventListener("webkitTransitionEnd",r.onTranslateToWrapperTransitionEnd))),!0}};function P(e){let{swiper:t,runCallbacks:s,direction:a,step:i}=e;const{activeIndex:r,previousIndex:n}=t;let l=a;if(l||(l=r>n?"next":r<n?"prev":"reset"),t.emit(\`transition\${i}\`),s&&r!==n){if("reset"===l)return void t.emit(\`slideResetTransition\${i}\`);t.emit(\`slideChangeTransition\${i}\`),"next"===l?t.emit(\`slideNextTransition\${i}\`):t.emit(\`slidePrevTransition\${i}\`)}}var k={slideTo:function(e,t,s,a,i){if(void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),"number"!=typeof e&&"string"!=typeof e)throw new Error(\`The 'index' argument cannot have type other than 'number' or 'string'. [\${typeof e}] given.\`);if("string"==typeof e){const t=parseInt(e,10);if(!isFinite(t))throw new Error(\`The passed-in 'index' (string) couldn't be converted to 'number'. [\${e}] given.\`);e=t}const r=this;let n=e;n<0&&(n=0);const{params:l,snapGrid:o,slidesGrid:d,previousIndex:c,activeIndex:p,rtlTranslate:u,wrapperEl:h,enabled:m}=r;if(r.animating&&l.preventInteractionOnTransition||!m&&!a&&!i)return!1;const f=Math.min(r.params.slidesPerGroupSkip,n);let g=f+Math.floor((n-f)/r.params.slidesPerGroup);g>=o.length&&(g=o.length-1);const v=-o[g];if(l.normalizeSlideIndex)for(let e=0;e<d.length;e+=1){const t=-Math.floor(100*v),s=Math.floor(100*d[e]),a=Math.floor(100*d[e+1]);void 0!==d[e+1]?t>=s&&t<a-(a-s)/2?n=e:t>=s&&t<a&&(n=e+1):t>=s&&(n=e)}if(r.initialized&&n!==p){if(!r.allowSlideNext&&v<r.translate&&v<r.minTranslate())return!1;if(!r.allowSlidePrev&&v>r.translate&&v>r.maxTranslate()&&(p||0)!==n)return!1}let b;if(n!==(c||0)&&s&&r.emit("beforeSlideChangeStart"),r.updateProgress(v),b=n>p?"next":n<p?"prev":"reset",u&&-v===r.translate||!u&&v===r.translate)return r.updateActiveIndex(n),l.autoHeight&&r.updateAutoHeight(),r.updateSlidesClasses(),"slide"!==l.effect&&r.setTranslate(v),"reset"!==b&&(r.transitionStart(s,b),r.transitionEnd(s,b)),!1;if(l.cssMode){const e=r.isHorizontal(),s=u?v:-v;if(0===t){const t=r.virtual&&r.params.virtual.enabled;t&&(r.wrapperEl.style.scrollSnapType="none",r._immediateVirtual=!0),h[e?"scrollLeft":"scrollTop"]=s,t&&requestAnimationFrame((()=>{r.wrapperEl.style.scrollSnapType="",r._swiperImmediateVirtual=!1}))}else{if(!r.support.smoothScroll)return w({swiper:r,targetPosition:s,side:e?"left":"top"}),!0;h.scrollTo({[e?"left":"top"]:s,behavior:"smooth"})}return!0}return r.setTransition(t),r.setTranslate(v),r.updateActiveIndex(n),r.updateSlidesClasses(),r.emit("beforeTransitionStart",t,a),r.transitionStart(s,b),0===t?r.transitionEnd(s,b):r.animating||(r.animating=!0,r.onSlideToWrapperTransitionEnd||(r.onSlideToWrapperTransitionEnd=function(e){r&&!r.destroyed&&e.target===this&&(r.\$wrapperEl[0].removeEventListener("transitionend",r.onSlideToWrapperTransitionEnd),r.\$wrapperEl[0].removeEventListener("webkitTransitionEnd",r.onSlideToWrapperTransitionEnd),r.onSlideToWrapperTransitionEnd=null,delete r.onSlideToWrapperTransitionEnd,r.transitionEnd(s,b))}),r.\$wrapperEl[0].addEventListener("transitionend",r.onSlideToWrapperTransitionEnd),r.\$wrapperEl[0].addEventListener("webkitTransitionEnd",r.onSlideToWrapperTransitionEnd)),!0},slideToLoop:function(e,t,s,a){if(void 0===e&&(e=0),void 0===t&&(t=this.params.speed),void 0===s&&(s=!0),"string"==typeof e){const t=parseInt(e,10);if(!isFinite(t))throw new Error(\`The passed-in 'index' (string) couldn't be converted to 'number'. [\${e}] given.\`);e=t}const i=this;let r=e;return i.params.loop&&(r+=i.loopedSlides),i.slideTo(r,t,s,a)},slideNext:function(e,t,s){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0);const a=this,{animating:i,enabled:r,params:n}=a;if(!r)return a;let l=n.slidesPerGroup;"auto"===n.slidesPerView&&1===n.slidesPerGroup&&n.slidesPerGroupAuto&&(l=Math.max(a.slidesPerViewDynamic("current",!0),1));const o=a.activeIndex<n.slidesPerGroupSkip?1:l;if(n.loop){if(i&&n.loopPreventsSlide)return!1;a.loopFix(),a._clientLeft=a.\$wrapperEl[0].clientLeft}return n.rewind&&a.isEnd?a.slideTo(0,e,t,s):a.slideTo(a.activeIndex+o,e,t,s)},slidePrev:function(e,t,s){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0);const a=this,{params:i,animating:r,snapGrid:n,slidesGrid:l,rtlTranslate:o,enabled:d}=a;if(!d)return a;if(i.loop){if(r&&i.loopPreventsSlide)return!1;a.loopFix(),a._clientLeft=a.\$wrapperEl[0].clientLeft}function c(e){return e<0?-Math.floor(Math.abs(e)):Math.floor(e)}const p=c(o?a.translate:-a.translate),u=n.map((e=>c(e)));let h=n[u.indexOf(p)-1];if(void 0===h&&i.cssMode){let e;n.forEach(((t,s)=>{p>=t&&(e=s)})),void 0!==e&&(h=n[e>0?e-1:e])}let m=0;if(void 0!==h&&(m=l.indexOf(h),m<0&&(m=a.activeIndex-1),"auto"===i.slidesPerView&&1===i.slidesPerGroup&&i.slidesPerGroupAuto&&(m=m-a.slidesPerViewDynamic("previous",!0)+1,m=Math.max(m,0))),i.rewind&&a.isBeginning){const i=a.params.virtual&&a.params.virtual.enabled&&a.virtual?a.virtual.slides.length-1:a.slides.length-1;return a.slideTo(i,e,t,s)}return a.slideTo(m,e,t,s)},slideReset:function(e,t,s){return void 0===e&&(e=this.params.speed),void 0===t&&(t=!0),this.slideTo(this.activeIndex,e,t,s)},slideToClosest:function(e,t,s,a){void 0===e&&(e=this.params.speed),void 0===t&&(t=!0),void 0===a&&(a=.5);const i=this;let r=i.activeIndex;const n=Math.min(i.params.slidesPerGroupSkip,r),l=n+Math.floor((r-n)/i.params.slidesPerGroup),o=i.rtlTranslate?i.translate:-i.translate;if(o>=i.snapGrid[l]){const e=i.snapGrid[l];o-e>(i.snapGrid[l+1]-e)*a&&(r+=i.params.slidesPerGroup)}else{const e=i.snapGrid[l-1];o-e<=(i.snapGrid[l]-e)*a&&(r-=i.params.slidesPerGroup)}return r=Math.max(r,0),r=Math.min(r,i.slidesGrid.length-1),i.slideTo(r,e,t,s)},slideToClickedSlide:function(){const e=this,{params:t,\$wrapperEl:s}=e,a="auto"===t.slidesPerView?e.slidesPerViewDynamic():t.slidesPerView;let i,r=e.clickedIndex;if(t.loop){if(e.animating)return;i=parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"),10),t.centeredSlides?r<e.loopedSlides-a/2||r>e.slides.length-e.loopedSlides+a/2?(e.loopFix(),r=s.children(\`.\${t.slideClass}[data-swiper-slide-index="\${i}"]:not(.\${t.slideDuplicateClass})\`).eq(0).index(),p((()=>{e.slideTo(r)}))):e.slideTo(r):r>e.slides.length-a?(e.loopFix(),r=s.children(\`.\${t.slideClass}[data-swiper-slide-index="\${i}"]:not(.\${t.slideDuplicateClass})\`).eq(0).index(),p((()=>{e.slideTo(r)}))):e.slideTo(r)}else e.slideTo(r)}};var z={loopCreate:function(){const e=this,t=a(),{params:s,\$wrapperEl:i}=e,r=i.children().length>0?d(i.children()[0].parentNode):i;r.children(\`.\${s.slideClass}.\${s.slideDuplicateClass}\`).remove();let n=r.children(\`.\${s.slideClass}\`);if(s.loopFillGroupWithBlank){const e=s.slidesPerGroup-n.length%s.slidesPerGroup;if(e!==s.slidesPerGroup){for(let a=0;a<e;a+=1){const e=d(t.createElement("div")).addClass(\`\${s.slideClass} \${s.slideBlankClass}\`);r.append(e)}n=r.children(\`.\${s.slideClass}\`)}}"auto"!==s.slidesPerView||s.loopedSlides||(s.loopedSlides=n.length),e.loopedSlides=Math.ceil(parseFloat(s.loopedSlides||s.slidesPerView,10)),e.loopedSlides+=s.loopAdditionalSlides,e.loopedSlides>n.length&&e.params.loopedSlidesLimit&&(e.loopedSlides=n.length);const l=[],o=[];n.each(((e,t)=>{d(e).attr("data-swiper-slide-index",t)}));for(let t=0;t<e.loopedSlides;t+=1){const e=t-Math.floor(t/n.length)*n.length;o.push(n.eq(e)[0]),l.unshift(n.eq(n.length-e-1)[0])}for(let e=0;e<o.length;e+=1)r.append(d(o[e].cloneNode(!0)).addClass(s.slideDuplicateClass));for(let e=l.length-1;e>=0;e-=1)r.prepend(d(l[e].cloneNode(!0)).addClass(s.slideDuplicateClass))},loopFix:function(){const e=this;e.emit("beforeLoopFix");const{activeIndex:t,slides:s,loopedSlides:a,allowSlidePrev:i,allowSlideNext:r,snapGrid:n,rtlTranslate:l}=e;let o;e.allowSlidePrev=!0,e.allowSlideNext=!0;const d=-n[t]-e.getTranslate();if(t<a){o=s.length-3*a+t,o+=a;e.slideTo(o,0,!1,!0)&&0!==d&&e.setTranslate((l?-e.translate:e.translate)-d)}else if(t>=s.length-a){o=-s.length+t+a,o+=a;e.slideTo(o,0,!1,!0)&&0!==d&&e.setTranslate((l?-e.translate:e.translate)-d)}e.allowSlidePrev=i,e.allowSlideNext=r,e.emit("loopFix")},loopDestroy:function(){const{\$wrapperEl:e,params:t,slides:s}=this;e.children(\`.\${t.slideClass}.\${t.slideDuplicateClass},.\${t.slideClass}.\${t.slideBlankClass}\`).remove(),s.removeAttr("data-swiper-slide-index")}};function L(e){const t=this,s=a(),i=r(),n=t.touchEventsData,{params:l,touches:o,enabled:c}=t;if(!c)return;if(t.animating&&l.preventInteractionOnTransition)return;!t.animating&&l.cssMode&&l.loop&&t.loopFix();let p=e;p.originalEvent&&(p=p.originalEvent);let h=d(p.target);if("wrapper"===l.touchEventsTarget&&!h.closest(t.wrapperEl).length)return;if(n.isTouchEvent="touchstart"===p.type,!n.isTouchEvent&&"which"in p&&3===p.which)return;if(!n.isTouchEvent&&"button"in p&&p.button>0)return;if(n.isTouched&&n.isMoved)return;const m=!!l.noSwipingClass&&""!==l.noSwipingClass,f=e.composedPath?e.composedPath():e.path;m&&p.target&&p.target.shadowRoot&&f&&(h=d(f[0]));const g=l.noSwipingSelector?l.noSwipingSelector:\`.\${l.noSwipingClass}\`,v=!(!p.target||!p.target.shadowRoot);if(l.noSwiping&&(v?function(e,t){return void 0===t&&(t=this),function t(s){if(!s||s===a()||s===r())return null;s.assignedSlot&&(s=s.assignedSlot);const i=s.closest(e);return i||s.getRootNode?i||t(s.getRootNode().host):null}(t)}(g,h[0]):h.closest(g)[0]))return void(t.allowClick=!0);if(l.swipeHandler&&!h.closest(l.swipeHandler)[0])return;o.currentX="touchstart"===p.type?p.targetTouches[0].pageX:p.pageX,o.currentY="touchstart"===p.type?p.targetTouches[0].pageY:p.pageY;const w=o.currentX,b=o.currentY,x=l.edgeSwipeDetection||l.iOSEdgeSwipeDetection,y=l.edgeSwipeThreshold||l.iOSEdgeSwipeThreshold;if(x&&(w<=y||w>=i.innerWidth-y)){if("prevent"!==x)return;e.preventDefault()}if(Object.assign(n,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),o.startX=w,o.startY=b,n.touchStartTime=u(),t.allowClick=!0,t.updateSize(),t.swipeDirection=void 0,l.threshold>0&&(n.allowThresholdMove=!1),"touchstart"!==p.type){let e=!0;h.is(n.focusableElements)&&(e=!1,"SELECT"===h[0].nodeName&&(n.isTouched=!1)),s.activeElement&&d(s.activeElement).is(n.focusableElements)&&s.activeElement!==h[0]&&s.activeElement.blur();const a=e&&t.allowTouchMove&&l.touchStartPreventDefault;!l.touchStartForcePreventDefault&&!a||h[0].isContentEditable||p.preventDefault()}t.params.freeMode&&t.params.freeMode.enabled&&t.freeMode&&t.animating&&!l.cssMode&&t.freeMode.onTouchStart(),t.emit("touchStart",p)}function O(e){const t=a(),s=this,i=s.touchEventsData,{params:r,touches:n,rtlTranslate:l,enabled:o}=s;if(!o)return;let c=e;if(c.originalEvent&&(c=c.originalEvent),!i.isTouched)return void(i.startMoving&&i.isScrolling&&s.emit("touchMoveOpposite",c));if(i.isTouchEvent&&"touchmove"!==c.type)return;const p="touchmove"===c.type&&c.targetTouches&&(c.targetTouches[0]||c.changedTouches[0]),h="touchmove"===c.type?p.pageX:c.pageX,m="touchmove"===c.type?p.pageY:c.pageY;if(c.preventedByNestedSwiper)return n.startX=h,void(n.startY=m);if(!s.allowTouchMove)return d(c.target).is(i.focusableElements)||(s.allowClick=!1),void(i.isTouched&&(Object.assign(n,{startX:h,startY:m,currentX:h,currentY:m}),i.touchStartTime=u()));if(i.isTouchEvent&&r.touchReleaseOnEdges&&!r.loop)if(s.isVertical()){if(m<n.startY&&s.translate<=s.maxTranslate()||m>n.startY&&s.translate>=s.minTranslate())return i.isTouched=!1,void(i.isMoved=!1)}else if(h<n.startX&&s.translate<=s.maxTranslate()||h>n.startX&&s.translate>=s.minTranslate())return;if(i.isTouchEvent&&t.activeElement&&c.target===t.activeElement&&d(c.target).is(i.focusableElements))return i.isMoved=!0,void(s.allowClick=!1);if(i.allowTouchCallbacks&&s.emit("touchMove",c),c.targetTouches&&c.targetTouches.length>1)return;n.currentX=h,n.currentY=m;const f=n.currentX-n.startX,g=n.currentY-n.startY;if(s.params.threshold&&Math.sqrt(f**2+g**2)<s.params.threshold)return;if(void 0===i.isScrolling){let e;s.isHorizontal()&&n.currentY===n.startY||s.isVertical()&&n.currentX===n.startX?i.isScrolling=!1:f*f+g*g>=25&&(e=180*Math.atan2(Math.abs(g),Math.abs(f))/Math.PI,i.isScrolling=s.isHorizontal()?e>r.touchAngle:90-e>r.touchAngle)}if(i.isScrolling&&s.emit("touchMoveOpposite",c),void 0===i.startMoving&&(n.currentX===n.startX&&n.currentY===n.startY||(i.startMoving=!0)),i.isScrolling)return void(i.isTouched=!1);if(!i.startMoving)return;s.allowClick=!1,!r.cssMode&&c.cancelable&&c.preventDefault(),r.touchMoveStopPropagation&&!r.nested&&c.stopPropagation(),i.isMoved||(r.loop&&!r.cssMode&&s.loopFix(),i.startTranslate=s.getTranslate(),s.setTransition(0),s.animating&&s.\$wrapperEl.trigger("webkitTransitionEnd transitionend"),i.allowMomentumBounce=!1,!r.grabCursor||!0!==s.allowSlideNext&&!0!==s.allowSlidePrev||s.setGrabCursor(!0),s.emit("sliderFirstMove",c)),s.emit("sliderMove",c),i.isMoved=!0;let v=s.isHorizontal()?f:g;n.diff=v,v*=r.touchRatio,l&&(v=-v),s.swipeDirection=v>0?"prev":"next",i.currentTranslate=v+i.startTranslate;let w=!0,b=r.resistanceRatio;if(r.touchReleaseOnEdges&&(b=0),v>0&&i.currentTranslate>s.minTranslate()?(w=!1,r.resistance&&(i.currentTranslate=s.minTranslate()-1+(-s.minTranslate()+i.startTranslate+v)**b)):v<0&&i.currentTranslate<s.maxTranslate()&&(w=!1,r.resistance&&(i.currentTranslate=s.maxTranslate()+1-(s.maxTranslate()-i.startTranslate-v)**b)),w&&(c.preventedByNestedSwiper=!0),!s.allowSlideNext&&"next"===s.swipeDirection&&i.currentTranslate<i.startTranslate&&(i.currentTranslate=i.startTranslate),!s.allowSlidePrev&&"prev"===s.swipeDirection&&i.currentTranslate>i.startTranslate&&(i.currentTranslate=i.startTranslate),s.allowSlidePrev||s.allowSlideNext||(i.currentTranslate=i.startTranslate),r.threshold>0){if(!(Math.abs(v)>r.threshold||i.allowThresholdMove))return void(i.currentTranslate=i.startTranslate);if(!i.allowThresholdMove)return i.allowThresholdMove=!0,n.startX=n.currentX,n.startY=n.currentY,i.currentTranslate=i.startTranslate,void(n.diff=s.isHorizontal()?n.currentX-n.startX:n.currentY-n.startY)}r.followFinger&&!r.cssMode&&((r.freeMode&&r.freeMode.enabled&&s.freeMode||r.watchSlidesProgress)&&(s.updateActiveIndex(),s.updateSlidesClasses()),s.params.freeMode&&r.freeMode.enabled&&s.freeMode&&s.freeMode.onTouchMove(),s.updateProgress(i.currentTranslate),s.setTranslate(i.currentTranslate))}function I(e){const t=this,s=t.touchEventsData,{params:a,touches:i,rtlTranslate:r,slidesGrid:n,enabled:l}=t;if(!l)return;let o=e;if(o.originalEvent&&(o=o.originalEvent),s.allowTouchCallbacks&&t.emit("touchEnd",o),s.allowTouchCallbacks=!1,!s.isTouched)return s.isMoved&&a.grabCursor&&t.setGrabCursor(!1),s.isMoved=!1,void(s.startMoving=!1);a.grabCursor&&s.isMoved&&s.isTouched&&(!0===t.allowSlideNext||!0===t.allowSlidePrev)&&t.setGrabCursor(!1);const d=u(),c=d-s.touchStartTime;if(t.allowClick){const e=o.path||o.composedPath&&o.composedPath();t.updateClickedSlide(e&&e[0]||o.target),t.emit("tap click",o),c<300&&d-s.lastClickTime<300&&t.emit("doubleTap doubleClick",o)}if(s.lastClickTime=u(),p((()=>{t.destroyed||(t.allowClick=!0)})),!s.isTouched||!s.isMoved||!t.swipeDirection||0===i.diff||s.currentTranslate===s.startTranslate)return s.isTouched=!1,s.isMoved=!1,void(s.startMoving=!1);let h;if(s.isTouched=!1,s.isMoved=!1,s.startMoving=!1,h=a.followFinger?r?t.translate:-t.translate:-s.currentTranslate,a.cssMode)return;if(t.params.freeMode&&a.freeMode.enabled)return void t.freeMode.onTouchEnd({currentPos:h});let m=0,f=t.slidesSizesGrid[0];for(let e=0;e<n.length;e+=e<a.slidesPerGroupSkip?1:a.slidesPerGroup){const t=e<a.slidesPerGroupSkip-1?1:a.slidesPerGroup;void 0!==n[e+t]?h>=n[e]&&h<n[e+t]&&(m=e,f=n[e+t]-n[e]):h>=n[e]&&(m=e,f=n[n.length-1]-n[n.length-2])}let g=null,v=null;a.rewind&&(t.isBeginning?v=t.params.virtual&&t.params.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1:t.isEnd&&(g=0));const w=(h-n[m])/f,b=m<a.slidesPerGroupSkip-1?1:a.slidesPerGroup;if(c>a.longSwipesMs){if(!a.longSwipes)return void t.slideTo(t.activeIndex);"next"===t.swipeDirection&&(w>=a.longSwipesRatio?t.slideTo(a.rewind&&t.isEnd?g:m+b):t.slideTo(m)),"prev"===t.swipeDirection&&(w>1-a.longSwipesRatio?t.slideTo(m+b):null!==v&&w<0&&Math.abs(w)>a.longSwipesRatio?t.slideTo(v):t.slideTo(m))}else{if(!a.shortSwipes)return void t.slideTo(t.activeIndex);t.navigation&&(o.target===t.navigation.nextEl||o.target===t.navigation.prevEl)?o.target===t.navigation.nextEl?t.slideTo(m+b):t.slideTo(m):("next"===t.swipeDirection&&t.slideTo(null!==g?g:m+b),"prev"===t.swipeDirection&&t.slideTo(null!==v?v:m))}}function A(){const e=this,{params:t,el:s}=e;if(s&&0===s.offsetWidth)return;t.breakpoints&&e.setBreakpoint();const{allowSlideNext:a,allowSlidePrev:i,snapGrid:r}=e;e.allowSlideNext=!0,e.allowSlidePrev=!0,e.updateSize(),e.updateSlides(),e.updateSlidesClasses(),("auto"===t.slidesPerView||t.slidesPerView>1)&&e.isEnd&&!e.isBeginning&&!e.params.centeredSlides?e.slideTo(e.slides.length-1,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),e.autoplay&&e.autoplay.running&&e.autoplay.paused&&e.autoplay.run(),e.allowSlidePrev=i,e.allowSlideNext=a,e.params.watchOverflow&&r!==e.snapGrid&&e.checkOverflow()}function D(e){const t=this;t.enabled&&(t.allowClick||(t.params.preventClicks&&e.preventDefault(),t.params.preventClicksPropagation&&t.animating&&(e.stopPropagation(),e.stopImmediatePropagation())))}function G(){const e=this,{wrapperEl:t,rtlTranslate:s,enabled:a}=e;if(!a)return;let i;e.previousTranslate=e.translate,e.isHorizontal()?e.translate=-t.scrollLeft:e.translate=-t.scrollTop,0===e.translate&&(e.translate=0),e.updateActiveIndex(),e.updateSlidesClasses();const r=e.maxTranslate()-e.minTranslate();i=0===r?0:(e.translate-e.minTranslate())/r,i!==e.progress&&e.updateProgress(s?-e.translate:e.translate),e.emit("setTranslate",e.translate,!1)}let N=!1;function B(){}const H=(e,t)=>{const s=a(),{params:i,touchEvents:r,el:n,wrapperEl:l,device:o,support:d}=e,c=!!i.nested,p="on"===t?"addEventListener":"removeEventListener",u=t;if(d.touch){const t=!("touchstart"!==r.start||!d.passiveListener||!i.passiveListeners)&&{passive:!0,capture:!1};n[p](r.start,e.onTouchStart,t),n[p](r.move,e.onTouchMove,d.passiveListener?{passive:!1,capture:c}:c),n[p](r.end,e.onTouchEnd,t),r.cancel&&n[p](r.cancel,e.onTouchEnd,t)}else n[p](r.start,e.onTouchStart,!1),s[p](r.move,e.onTouchMove,c),s[p](r.end,e.onTouchEnd,!1);(i.preventClicks||i.preventClicksPropagation)&&n[p]("click",e.onClick,!0),i.cssMode&&l[p]("scroll",e.onScroll),i.updateOnWindowResize?e[u](o.ios||o.android?"resize orientationchange observerUpdate":"resize observerUpdate",A,!0):e[u]("observerUpdate",A,!0)};var X={attachEvents:function(){const e=this,t=a(),{params:s,support:i}=e;e.onTouchStart=L.bind(e),e.onTouchMove=O.bind(e),e.onTouchEnd=I.bind(e),s.cssMode&&(e.onScroll=G.bind(e)),e.onClick=D.bind(e),i.touch&&!N&&(t.addEventListener("touchstart",B),N=!0),H(e,"on")},detachEvents:function(){H(this,"off")}};const Y=(e,t)=>e.grid&&t.grid&&t.grid.rows>1;var R={addClasses:function(){const e=this,{classNames:t,params:s,rtl:a,\$el:i,device:r,support:n}=e,l=function(e,t){const s=[];return e.forEach((e=>{"object"==typeof e?Object.keys(e).forEach((a=>{e[a]&&s.push(t+a)})):"string"==typeof e&&s.push(t+e)})),s}(["initialized",s.direction,{"pointer-events":!n.touch},{"free-mode":e.params.freeMode&&s.freeMode.enabled},{autoheight:s.autoHeight},{rtl:a},{grid:s.grid&&s.grid.rows>1},{"grid-column":s.grid&&s.grid.rows>1&&"column"===s.grid.fill},{android:r.android},{ios:r.ios},{"css-mode":s.cssMode},{centered:s.cssMode&&s.centeredSlides},{"watch-progress":s.watchSlidesProgress}],s.containerModifierClass);t.push(...l),i.addClass([...t].join(" ")),e.emitContainerClasses()},removeClasses:function(){const{\$el:e,classNames:t}=this;e.removeClass(t.join(" ")),this.emitContainerClasses()}};var W={init:!0,direction:"horizontal",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:0,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,preloadImages:!0,updateOnImagesReady:!0,loop:!1,loopAdditionalSlides:0,loopedSlides:null,loopedSlidesLimit:!0,loopFillGroupWithBlank:!1,loopPreventsSlide:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-invisible-blank",slideActiveClass:"swiper-slide-active",slideDuplicateActiveClass:"swiper-slide-duplicate-active",slideVisibleClass:"swiper-slide-visible",slideDuplicateClass:"swiper-slide-duplicate",slideNextClass:"swiper-slide-next",slideDuplicateNextClass:"swiper-slide-duplicate-next",slidePrevClass:"swiper-slide-prev",slideDuplicatePrevClass:"swiper-slide-duplicate-prev",wrapperClass:"swiper-wrapper",runCallbacksOnInit:!0,_emitClasses:!1};function j(e,t){return function(s){void 0===s&&(s={});const a=Object.keys(s)[0],i=s[a];"object"==typeof i&&null!==i?(["navigation","pagination","scrollbar"].indexOf(a)>=0&&!0===e[a]&&(e[a]={auto:!0}),a in e&&"enabled"in i?(!0===e[a]&&(e[a]={enabled:!0}),"object"!=typeof e[a]||"enabled"in e[a]||(e[a].enabled=!0),e[a]||(e[a]={enabled:!1}),g(t,s)):g(t,s)):g(t,s)}}const q={eventsEmitter:\$,update:S,translate:M,transition:{setTransition:function(e,t){const s=this;s.params.cssMode||s.\$wrapperEl.transition(e),s.emit("setTransition",e,t)},transitionStart:function(e,t){void 0===e&&(e=!0);const s=this,{params:a}=s;a.cssMode||(a.autoHeight&&s.updateAutoHeight(),P({swiper:s,runCallbacks:e,direction:t,step:"Start"}))},transitionEnd:function(e,t){void 0===e&&(e=!0);const s=this,{params:a}=s;s.animating=!1,a.cssMode||(s.setTransition(0),P({swiper:s,runCallbacks:e,direction:t,step:"End"}))}},slide:k,loop:z,grabCursor:{setGrabCursor:function(e){const t=this;if(t.support.touch||!t.params.simulateTouch||t.params.watchOverflow&&t.isLocked||t.params.cssMode)return;const s="container"===t.params.touchEventsTarget?t.el:t.wrapperEl;s.style.cursor="move",s.style.cursor=e?"grabbing":"grab"},unsetGrabCursor:function(){const e=this;e.support.touch||e.params.watchOverflow&&e.isLocked||e.params.cssMode||(e["container"===e.params.touchEventsTarget?"el":"wrapperEl"].style.cursor="")}},events:X,breakpoints:{setBreakpoint:function(){const e=this,{activeIndex:t,initialized:s,loopedSlides:a=0,params:i,\$el:r}=e,n=i.breakpoints;if(!n||n&&0===Object.keys(n).length)return;const l=e.getBreakpoint(n,e.params.breakpointsBase,e.el);if(!l||e.currentBreakpoint===l)return;const o=(l in n?n[l]:void 0)||e.originalParams,d=Y(e,i),c=Y(e,o),p=i.enabled;d&&!c?(r.removeClass(\`\${i.containerModifierClass}grid \${i.containerModifierClass}grid-column\`),e.emitContainerClasses()):!d&&c&&(r.addClass(\`\${i.containerModifierClass}grid\`),(o.grid.fill&&"column"===o.grid.fill||!o.grid.fill&&"column"===i.grid.fill)&&r.addClass(\`\${i.containerModifierClass}grid-column\`),e.emitContainerClasses()),["navigation","pagination","scrollbar"].forEach((t=>{const s=i[t]&&i[t].enabled,a=o[t]&&o[t].enabled;s&&!a&&e[t].disable(),!s&&a&&e[t].enable()}));const u=o.direction&&o.direction!==i.direction,h=i.loop&&(o.slidesPerView!==i.slidesPerView||u);u&&s&&e.changeDirection(),g(e.params,o);const m=e.params.enabled;Object.assign(e,{allowTouchMove:e.params.allowTouchMove,allowSlideNext:e.params.allowSlideNext,allowSlidePrev:e.params.allowSlidePrev}),p&&!m?e.disable():!p&&m&&e.enable(),e.currentBreakpoint=l,e.emit("_beforeBreakpoint",o),h&&s&&(e.loopDestroy(),e.loopCreate(),e.updateSlides(),e.slideTo(t-a+e.loopedSlides,0,!1)),e.emit("breakpoint",o)},getBreakpoint:function(e,t,s){if(void 0===t&&(t="window"),!e||"container"===t&&!s)return;let a=!1;const i=r(),n="window"===t?i.innerHeight:s.clientHeight,l=Object.keys(e).map((e=>{if("string"==typeof e&&0===e.indexOf("@")){const t=parseFloat(e.substr(1));return{value:n*t,point:e}}return{value:e,point:e}}));l.sort(((e,t)=>parseInt(e.value,10)-parseInt(t.value,10)));for(let e=0;e<l.length;e+=1){const{point:r,value:n}=l[e];"window"===t?i.matchMedia(\`(min-width: \${n}px)\`).matches&&(a=r):n<=s.clientWidth&&(a=r)}return a||"max"}},checkOverflow:{checkOverflow:function(){const e=this,{isLocked:t,params:s}=e,{slidesOffsetBefore:a}=s;if(a){const t=e.slides.length-1,s=e.slidesGrid[t]+e.slidesSizesGrid[t]+2*a;e.isLocked=e.size>s}else e.isLocked=1===e.snapGrid.length;!0===s.allowSlideNext&&(e.allowSlideNext=!e.isLocked),!0===s.allowSlidePrev&&(e.allowSlidePrev=!e.isLocked),t&&t!==e.isLocked&&(e.isEnd=!1),t!==e.isLocked&&e.emit(e.isLocked?"lock":"unlock")}},classes:R,images:{loadImage:function(e,t,s,a,i,n){const l=r();let o;function c(){n&&n()}d(e).parent("picture")[0]||e.complete&&i?c():t?(o=new l.Image,o.onload=c,o.onerror=c,a&&(o.sizes=a),s&&(o.srcset=s),t&&(o.src=t)):c()},preloadImages:function(){const e=this;function t(){null!=e&&e&&!e.destroyed&&(void 0!==e.imagesLoaded&&(e.imagesLoaded+=1),e.imagesLoaded===e.imagesToLoad.length&&(e.params.updateOnImagesReady&&e.update(),e.emit("imagesReady")))}e.imagesToLoad=e.\$el.find("img");for(let s=0;s<e.imagesToLoad.length;s+=1){const a=e.imagesToLoad[s];e.loadImage(a,a.currentSrc||a.getAttribute("src"),a.srcset||a.getAttribute("srcset"),a.sizes||a.getAttribute("sizes"),!0,t)}}}},_={};class V{constructor(){let e,t;for(var s=arguments.length,a=new Array(s),i=0;i<s;i++)a[i]=arguments[i];if(1===a.length&&a[0].constructor&&"Object"===Object.prototype.toString.call(a[0]).slice(8,-1)?t=a[0]:[e,t]=a,t||(t={}),t=g({},t),e&&!t.el&&(t.el=e),t.el&&d(t.el).length>1){const e=[];return d(t.el).each((s=>{const a=g({},t,{el:s});e.push(new V(a))})),e}const r=this;r.__swiper__=!0,r.support=E(),r.device=C({userAgent:t.userAgent}),r.browser=T(),r.eventsListeners={},r.eventsAnyListeners=[],r.modules=[...r.__modules__],t.modules&&Array.isArray(t.modules)&&r.modules.push(...t.modules);const n={};r.modules.forEach((e=>{e({swiper:r,extendParams:j(t,n),on:r.on.bind(r),once:r.once.bind(r),off:r.off.bind(r),emit:r.emit.bind(r)})}));const l=g({},W,n);return r.params=g({},l,_,t),r.originalParams=g({},r.params),r.passedParams=g({},t),r.params&&r.params.on&&Object.keys(r.params.on).forEach((e=>{r.on(e,r.params.on[e])})),r.params&&r.params.onAny&&r.onAny(r.params.onAny),r.\$=d,Object.assign(r,{enabled:r.params.enabled,el:e,classNames:[],slides:d(),slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal:()=>"horizontal"===r.params.direction,isVertical:()=>"vertical"===r.params.direction,activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,allowSlideNext:r.params.allowSlideNext,allowSlidePrev:r.params.allowSlidePrev,touchEvents:function(){const e=["touchstart","touchmove","touchend","touchcancel"],t=["pointerdown","pointermove","pointerup"];return r.touchEventsTouch={start:e[0],move:e[1],end:e[2],cancel:e[3]},r.touchEventsDesktop={start:t[0],move:t[1],end:t[2]},r.support.touch||!r.params.simulateTouch?r.touchEventsTouch:r.touchEventsDesktop}(),touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:r.params.focusableElements,lastClickTime:u(),clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,isTouchEvent:void 0,startMoving:void 0},allowClick:!0,allowTouchMove:r.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),r.emit("_swiper"),r.params.init&&r.init(),r}enable(){const e=this;e.enabled||(e.enabled=!0,e.params.grabCursor&&e.setGrabCursor(),e.emit("enable"))}disable(){const e=this;e.enabled&&(e.enabled=!1,e.params.grabCursor&&e.unsetGrabCursor(),e.emit("disable"))}setProgress(e,t){const s=this;e=Math.min(Math.max(e,0),1);const a=s.minTranslate(),i=(s.maxTranslate()-a)*e+a;s.translateTo(i,void 0===t?0:t),s.updateActiveIndex(),s.updateSlidesClasses()}emitContainerClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const t=e.el.className.split(" ").filter((t=>0===t.indexOf("swiper")||0===t.indexOf(e.params.containerModifierClass)));e.emit("_containerClasses",t.join(" "))}getSlideClasses(e){const t=this;return t.destroyed?"":e.className.split(" ").filter((e=>0===e.indexOf("swiper-slide")||0===e.indexOf(t.params.slideClass))).join(" ")}emitSlidesClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const t=[];e.slides.each((s=>{const a=e.getSlideClasses(s);t.push({slideEl:s,classNames:a}),e.emit("_slideClass",s,a)})),e.emit("_slideClasses",t)}slidesPerViewDynamic(e,t){void 0===e&&(e="current"),void 0===t&&(t=!1);const{params:s,slides:a,slidesGrid:i,slidesSizesGrid:r,size:n,activeIndex:l}=this;let o=1;if(s.centeredSlides){let e,t=a[l].swiperSlideSize;for(let s=l+1;s<a.length;s+=1)a[s]&&!e&&(t+=a[s].swiperSlideSize,o+=1,t>n&&(e=!0));for(let s=l-1;s>=0;s-=1)a[s]&&!e&&(t+=a[s].swiperSlideSize,o+=1,t>n&&(e=!0))}else if("current"===e)for(let e=l+1;e<a.length;e+=1){(t?i[e]+r[e]-i[l]<n:i[e]-i[l]<n)&&(o+=1)}else for(let e=l-1;e>=0;e-=1){i[l]-i[e]<n&&(o+=1)}return o}update(){const e=this;if(!e||e.destroyed)return;const{snapGrid:t,params:s}=e;function a(){const t=e.rtlTranslate?-1*e.translate:e.translate,s=Math.min(Math.max(t,e.maxTranslate()),e.minTranslate());e.setTranslate(s),e.updateActiveIndex(),e.updateSlidesClasses()}let i;s.breakpoints&&e.setBreakpoint(),e.updateSize(),e.updateSlides(),e.updateProgress(),e.updateSlidesClasses(),e.params.freeMode&&e.params.freeMode.enabled?(a(),e.params.autoHeight&&e.updateAutoHeight()):(i=("auto"===e.params.slidesPerView||e.params.slidesPerView>1)&&e.isEnd&&!e.params.centeredSlides?e.slideTo(e.slides.length-1,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),i||a()),s.watchOverflow&&t!==e.snapGrid&&e.checkOverflow(),e.emit("update")}changeDirection(e,t){void 0===t&&(t=!0);const s=this,a=s.params.direction;return e||(e="horizontal"===a?"vertical":"horizontal"),e===a||"horizontal"!==e&&"vertical"!==e||(s.\$el.removeClass(\`\${s.params.containerModifierClass}\${a}\`).addClass(\`\${s.params.containerModifierClass}\${e}\`),s.emitContainerClasses(),s.params.direction=e,s.slides.each((t=>{"vertical"===e?t.style.width="":t.style.height=""})),s.emit("changeDirection"),t&&s.update()),s}changeLanguageDirection(e){const t=this;t.rtl&&"rtl"===e||!t.rtl&&"ltr"===e||(t.rtl="rtl"===e,t.rtlTranslate="horizontal"===t.params.direction&&t.rtl,t.rtl?(t.\$el.addClass(\`\${t.params.containerModifierClass}rtl\`),t.el.dir="rtl"):(t.\$el.removeClass(\`\${t.params.containerModifierClass}rtl\`),t.el.dir="ltr"),t.update())}mount(e){const t=this;if(t.mounted)return!0;const s=d(e||t.params.el);if(!(e=s[0]))return!1;e.swiper=t;const i=()=>\`.\${(t.params.wrapperClass||"").trim().split(" ").join(".")}\`;let r=(()=>{if(e&&e.shadowRoot&&e.shadowRoot.querySelector){const t=d(e.shadowRoot.querySelector(i()));return t.children=e=>s.children(e),t}return s.children?s.children(i()):d(s).children(i())})();if(0===r.length&&t.params.createElements){const e=a().createElement("div");r=d(e),e.className=t.params.wrapperClass,s.append(e),s.children(\`.\${t.params.slideClass}\`).each((e=>{r.append(e)}))}return Object.assign(t,{\$el:s,el:e,\$wrapperEl:r,wrapperEl:r[0],mounted:!0,rtl:"rtl"===e.dir.toLowerCase()||"rtl"===s.css("direction"),rtlTranslate:"horizontal"===t.params.direction&&("rtl"===e.dir.toLowerCase()||"rtl"===s.css("direction")),wrongRTL:"-webkit-box"===r.css("display")}),!0}init(e){const t=this;if(t.initialized)return t;return!1===t.mount(e)||(t.emit("beforeInit"),t.params.breakpoints&&t.setBreakpoint(),t.addClasses(),t.params.loop&&t.loopCreate(),t.updateSize(),t.updateSlides(),t.params.watchOverflow&&t.checkOverflow(),t.params.grabCursor&&t.enabled&&t.setGrabCursor(),t.params.preloadImages&&t.preloadImages(),t.params.loop?t.slideTo(t.params.initialSlide+t.loopedSlides,0,t.params.runCallbacksOnInit,!1,!0):t.slideTo(t.params.initialSlide,0,t.params.runCallbacksOnInit,!1,!0),t.attachEvents(),t.initialized=!0,t.emit("init"),t.emit("afterInit")),t}destroy(e,t){void 0===e&&(e=!0),void 0===t&&(t=!0);const s=this,{params:a,\$el:i,\$wrapperEl:r,slides:n}=s;return void 0===s.params||s.destroyed||(s.emit("beforeDestroy"),s.initialized=!1,s.detachEvents(),a.loop&&s.loopDestroy(),t&&(s.removeClasses(),i.removeAttr("style"),r.removeAttr("style"),n&&n.length&&n.removeClass([a.slideVisibleClass,a.slideActiveClass,a.slideNextClass,a.slidePrevClass].join(" ")).removeAttr("style").removeAttr("data-swiper-slide-index")),s.emit("destroy"),Object.keys(s.eventsListeners).forEach((e=>{s.off(e)})),!1!==e&&(s.\$el[0].swiper=null,function(e){const t=e;Object.keys(t).forEach((e=>{try{t[e]=null}catch(e){}try{delete t[e]}catch(e){}}))}(s)),s.destroyed=!0),null}static extendDefaults(e){g(_,e)}static get extendedDefaults(){return _}static get defaults(){return W}static installModule(e){V.prototype.__modules__||(V.prototype.__modules__=[]);const t=V.prototype.__modules__;"function"==typeof e&&t.indexOf(e)<0&&t.push(e)}static use(e){return Array.isArray(e)?(e.forEach((e=>V.installModule(e))),V):(V.installModule(e),V)}}function F(e,t,s,i){const r=a();return e.params.createElements&&Object.keys(i).forEach((a=>{if(!s[a]&&!0===s.auto){let n=e.\$el.children(\`.\${i[a]}\`)[0];n||(n=r.createElement("div"),n.className=i[a],e.\$el.append(n)),s[a]=n,t[a]=n}})),s}function U(e){return void 0===e&&(e=""),\`.\${e.trim().replace(/([\\.:!\\/])/g,"\\\\\$1").replace(/ /g,".")}\`}function K(e){const t=this,{\$wrapperEl:s,params:a}=t;if(a.loop&&t.loopDestroy(),"object"==typeof e&&"length"in e)for(let t=0;t<e.length;t+=1)e[t]&&s.append(e[t]);else s.append(e);a.loop&&t.loopCreate(),a.observer||t.update()}function Z(e){const t=this,{params:s,\$wrapperEl:a,activeIndex:i}=t;s.loop&&t.loopDestroy();let r=i+1;if("object"==typeof e&&"length"in e){for(let t=0;t<e.length;t+=1)e[t]&&a.prepend(e[t]);r=i+e.length}else a.prepend(e);s.loop&&t.loopCreate(),s.observer||t.update(),t.slideTo(r,0,!1)}function Q(e,t){const s=this,{\$wrapperEl:a,params:i,activeIndex:r}=s;let n=r;i.loop&&(n-=s.loopedSlides,s.loopDestroy(),s.slides=a.children(\`.\${i.slideClass}\`));const l=s.slides.length;if(e<=0)return void s.prependSlide(t);if(e>=l)return void s.appendSlide(t);let o=n>e?n+1:n;const d=[];for(let t=l-1;t>=e;t-=1){const e=s.slides.eq(t);e.remove(),d.unshift(e)}if("object"==typeof t&&"length"in t){for(let e=0;e<t.length;e+=1)t[e]&&a.append(t[e]);o=n>e?n+t.length:n}else a.append(t);for(let e=0;e<d.length;e+=1)a.append(d[e]);i.loop&&s.loopCreate(),i.observer||s.update(),i.loop?s.slideTo(o+s.loopedSlides,0,!1):s.slideTo(o,0,!1)}function J(e){const t=this,{params:s,\$wrapperEl:a,activeIndex:i}=t;let r=i;s.loop&&(r-=t.loopedSlides,t.loopDestroy(),t.slides=a.children(\`.\${s.slideClass}\`));let n,l=r;if("object"==typeof e&&"length"in e){for(let s=0;s<e.length;s+=1)n=e[s],t.slides[n]&&t.slides.eq(n).remove(),n<l&&(l-=1);l=Math.max(l,0)}else n=e,t.slides[n]&&t.slides.eq(n).remove(),n<l&&(l-=1),l=Math.max(l,0);s.loop&&t.loopCreate(),s.observer||t.update(),s.loop?t.slideTo(l+t.loopedSlides,0,!1):t.slideTo(l,0,!1)}function ee(){const e=this,t=[];for(let s=0;s<e.slides.length;s+=1)t.push(s);e.removeSlide(t)}function te(e){const{effect:t,swiper:s,on:a,setTranslate:i,setTransition:r,overwriteParams:n,perspective:l,recreateShadows:o,getEffectParams:d}=e;let c;a("beforeInit",(()=>{if(s.params.effect!==t)return;s.classNames.push(\`\${s.params.containerModifierClass}\${t}\`),l&&l()&&s.classNames.push(\`\${s.params.containerModifierClass}3d\`);const e=n?n():{};Object.assign(s.params,e),Object.assign(s.originalParams,e)})),a("setTranslate",(()=>{s.params.effect===t&&i()})),a("setTransition",((e,a)=>{s.params.effect===t&&r(a)})),a("transitionEnd",(()=>{if(s.params.effect===t&&o){if(!d||!d().slideShadows)return;s.slides.each((e=>{s.\$(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").remove()})),o()}})),a("virtualUpdate",(()=>{s.params.effect===t&&(s.slides.length||(c=!0),requestAnimationFrame((()=>{c&&s.slides&&s.slides.length&&(i(),c=!1)})))}))}function se(e,t){return e.transformEl?t.find(e.transformEl).css({"backface-visibility":"hidden","-webkit-backface-visibility":"hidden"}):t}function ae(e){let{swiper:t,duration:s,transformEl:a,allSlides:i}=e;const{slides:r,activeIndex:n,\$wrapperEl:l}=t;if(t.params.virtualTranslate&&0!==s){let e,s=!1;e=i?a?r.find(a):r:a?r.eq(n).find(a):r.eq(n),e.transitionEnd((()=>{if(s)return;if(!t||t.destroyed)return;s=!0,t.animating=!1;const e=["webkitTransitionEnd","transitionend"];for(let t=0;t<e.length;t+=1)l.trigger(e[t])}))}}function ie(e,t,s){const a="swiper-slide-shadow"+(s?\`-\${s}\`:""),i=e.transformEl?t.find(e.transformEl):t;let r=i.children(\`.\${a}\`);return r.length||(r=d(\`<div class="swiper-slide-shadow\${s?\`-\${s}\`:""}"></div>\`),i.append(r)),r}Object.keys(q).forEach((e=>{Object.keys(q[e]).forEach((t=>{V.prototype[t]=q[e][t]}))})),V.use([function(e){let{swiper:t,on:s,emit:a}=e;const i=r();let n=null,l=null;const o=()=>{t&&!t.destroyed&&t.initialized&&(a("beforeResize"),a("resize"))},d=()=>{t&&!t.destroyed&&t.initialized&&a("orientationchange")};s("init",(()=>{t.params.resizeObserver&&void 0!==i.ResizeObserver?t&&!t.destroyed&&t.initialized&&(n=new ResizeObserver((e=>{l=i.requestAnimationFrame((()=>{const{width:s,height:a}=t;let i=s,r=a;e.forEach((e=>{let{contentBoxSize:s,contentRect:a,target:n}=e;n&&n!==t.el||(i=a?a.width:(s[0]||s).inlineSize,r=a?a.height:(s[0]||s).blockSize)})),i===s&&r===a||o()}))})),n.observe(t.el)):(i.addEventListener("resize",o),i.addEventListener("orientationchange",d))})),s("destroy",(()=>{l&&i.cancelAnimationFrame(l),n&&n.unobserve&&t.el&&(n.unobserve(t.el),n=null),i.removeEventListener("resize",o),i.removeEventListener("orientationchange",d)}))},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=[],l=r(),o=function(e,t){void 0===t&&(t={});const s=new(l.MutationObserver||l.WebkitMutationObserver)((e=>{if(1===e.length)return void i("observerUpdate",e[0]);const t=function(){i("observerUpdate",e[0])};l.requestAnimationFrame?l.requestAnimationFrame(t):l.setTimeout(t,0)}));s.observe(e,{attributes:void 0===t.attributes||t.attributes,childList:void 0===t.childList||t.childList,characterData:void 0===t.characterData||t.characterData}),n.push(s)};s({observer:!1,observeParents:!1,observeSlideChildren:!1}),a("init",(()=>{if(t.params.observer){if(t.params.observeParents){const e=t.\$el.parents();for(let t=0;t<e.length;t+=1)o(e[t])}o(t.\$el[0],{childList:t.params.observeSlideChildren}),o(t.\$wrapperEl[0],{attributes:!1})}})),a("destroy",(()=>{n.forEach((e=>{e.disconnect()})),n.splice(0,n.length)}))}]);const re=[function(e){let t,{swiper:s,extendParams:a,on:i,emit:r}=e;function n(e,t){const a=s.params.virtual;if(a.cache&&s.virtual.cache[t])return s.virtual.cache[t];const i=a.renderSlide?d(a.renderSlide.call(s,e,t)):d(\`<div class="\${s.params.slideClass}" data-swiper-slide-index="\${t}">\${e}</div>\`);return i.attr("data-swiper-slide-index")||i.attr("data-swiper-slide-index",t),a.cache&&(s.virtual.cache[t]=i),i}function l(e){const{slidesPerView:t,slidesPerGroup:a,centeredSlides:i}=s.params,{addSlidesBefore:l,addSlidesAfter:o}=s.params.virtual,{from:d,to:c,slides:p,slidesGrid:u,offset:h}=s.virtual;s.params.cssMode||s.updateActiveIndex();const m=s.activeIndex||0;let f,g,v;f=s.rtlTranslate?"right":s.isHorizontal()?"left":"top",i?(g=Math.floor(t/2)+a+o,v=Math.floor(t/2)+a+l):(g=t+(a-1)+o,v=a+l);const w=Math.max((m||0)-v,0),b=Math.min((m||0)+g,p.length-1),x=(s.slidesGrid[w]||0)-(s.slidesGrid[0]||0);function y(){s.updateSlides(),s.updateProgress(),s.updateSlidesClasses(),s.lazy&&s.params.lazy.enabled&&s.lazy.load(),r("virtualUpdate")}if(Object.assign(s.virtual,{from:w,to:b,offset:x,slidesGrid:s.slidesGrid}),d===w&&c===b&&!e)return s.slidesGrid!==u&&x!==h&&s.slides.css(f,\`\${x}px\`),s.updateProgress(),void r("virtualUpdate");if(s.params.virtual.renderExternal)return s.params.virtual.renderExternal.call(s,{offset:x,from:w,to:b,slides:function(){const e=[];for(let t=w;t<=b;t+=1)e.push(p[t]);return e}()}),void(s.params.virtual.renderExternalUpdate?y():r("virtualUpdate"));const E=[],C=[];if(e)s.\$wrapperEl.find(\`.\${s.params.slideClass}\`).remove();else for(let e=d;e<=c;e+=1)(e<w||e>b)&&s.\$wrapperEl.find(\`.\${s.params.slideClass}[data-swiper-slide-index="\${e}"]\`).remove();for(let t=0;t<p.length;t+=1)t>=w&&t<=b&&(void 0===c||e?C.push(t):(t>c&&C.push(t),t<d&&E.push(t)));C.forEach((e=>{s.\$wrapperEl.append(n(p[e],e))})),E.sort(((e,t)=>t-e)).forEach((e=>{s.\$wrapperEl.prepend(n(p[e],e))})),s.\$wrapperEl.children(".swiper-slide").css(f,\`\${x}px\`),y()}a({virtual:{enabled:!1,slides:[],cache:!0,renderSlide:null,renderExternal:null,renderExternalUpdate:!0,addSlidesBefore:0,addSlidesAfter:0}}),s.virtual={cache:{},from:void 0,to:void 0,slides:[],offset:0,slidesGrid:[]},i("beforeInit",(()=>{s.params.virtual.enabled&&(s.virtual.slides=s.params.virtual.slides,s.classNames.push(\`\${s.params.containerModifierClass}virtual\`),s.params.watchSlidesProgress=!0,s.originalParams.watchSlidesProgress=!0,s.params.initialSlide||l())})),i("setTranslate",(()=>{s.params.virtual.enabled&&(s.params.cssMode&&!s._immediateVirtual?(clearTimeout(t),t=setTimeout((()=>{l()}),100)):l())})),i("init update resize",(()=>{s.params.virtual.enabled&&s.params.cssMode&&v(s.wrapperEl,"--swiper-virtual-size",\`\${s.virtualSize}px\`)})),Object.assign(s.virtual,{appendSlide:function(e){if("object"==typeof e&&"length"in e)for(let t=0;t<e.length;t+=1)e[t]&&s.virtual.slides.push(e[t]);else s.virtual.slides.push(e);l(!0)},prependSlide:function(e){const t=s.activeIndex;let a=t+1,i=1;if(Array.isArray(e)){for(let t=0;t<e.length;t+=1)e[t]&&s.virtual.slides.unshift(e[t]);a=t+e.length,i=e.length}else s.virtual.slides.unshift(e);if(s.params.virtual.cache){const e=s.virtual.cache,t={};Object.keys(e).forEach((s=>{const a=e[s],r=a.attr("data-swiper-slide-index");r&&a.attr("data-swiper-slide-index",parseInt(r,10)+i),t[parseInt(s,10)+i]=a})),s.virtual.cache=t}l(!0),s.slideTo(a,0)},removeSlide:function(e){if(null==e)return;let t=s.activeIndex;if(Array.isArray(e))for(let a=e.length-1;a>=0;a-=1)s.virtual.slides.splice(e[a],1),s.params.virtual.cache&&delete s.virtual.cache[e[a]],e[a]<t&&(t-=1),t=Math.max(t,0);else s.virtual.slides.splice(e,1),s.params.virtual.cache&&delete s.virtual.cache[e],e<t&&(t-=1),t=Math.max(t,0);l(!0),s.slideTo(t,0)},removeAllSlides:function(){s.virtual.slides=[],s.params.virtual.cache&&(s.virtual.cache={}),l(!0),s.slideTo(0,0)},update:l})},function(e){let{swiper:t,extendParams:s,on:i,emit:n}=e;const l=a(),o=r();function c(e){if(!t.enabled)return;const{rtlTranslate:s}=t;let a=e;a.originalEvent&&(a=a.originalEvent);const i=a.keyCode||a.charCode,r=t.params.keyboard.pageUpDown,d=r&&33===i,c=r&&34===i,p=37===i,u=39===i,h=38===i,m=40===i;if(!t.allowSlideNext&&(t.isHorizontal()&&u||t.isVertical()&&m||c))return!1;if(!t.allowSlidePrev&&(t.isHorizontal()&&p||t.isVertical()&&h||d))return!1;if(!(a.shiftKey||a.altKey||a.ctrlKey||a.metaKey||l.activeElement&&l.activeElement.nodeName&&("input"===l.activeElement.nodeName.toLowerCase()||"textarea"===l.activeElement.nodeName.toLowerCase()))){if(t.params.keyboard.onlyInViewport&&(d||c||p||u||h||m)){let e=!1;if(t.\$el.parents(\`.\${t.params.slideClass}\`).length>0&&0===t.\$el.parents(\`.\${t.params.slideActiveClass}\`).length)return;const a=t.\$el,i=a[0].clientWidth,r=a[0].clientHeight,n=o.innerWidth,l=o.innerHeight,d=t.\$el.offset();s&&(d.left-=t.\$el[0].scrollLeft);const c=[[d.left,d.top],[d.left+i,d.top],[d.left,d.top+r],[d.left+i,d.top+r]];for(let t=0;t<c.length;t+=1){const s=c[t];if(s[0]>=0&&s[0]<=n&&s[1]>=0&&s[1]<=l){if(0===s[0]&&0===s[1])continue;e=!0}}if(!e)return}t.isHorizontal()?((d||c||p||u)&&(a.preventDefault?a.preventDefault():a.returnValue=!1),((c||u)&&!s||(d||p)&&s)&&t.slideNext(),((d||p)&&!s||(c||u)&&s)&&t.slidePrev()):((d||c||h||m)&&(a.preventDefault?a.preventDefault():a.returnValue=!1),(c||m)&&t.slideNext(),(d||h)&&t.slidePrev()),n("keyPress",i)}}function p(){t.keyboard.enabled||(d(l).on("keydown",c),t.keyboard.enabled=!0)}function u(){t.keyboard.enabled&&(d(l).off("keydown",c),t.keyboard.enabled=!1)}t.keyboard={enabled:!1},s({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0}}),i("init",(()=>{t.params.keyboard.enabled&&p()})),i("destroy",(()=>{t.keyboard.enabled&&u()})),Object.assign(t.keyboard,{enable:p,disable:u})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=r();let l;s({mousewheel:{enabled:!1,releaseOnEdges:!1,invert:!1,forceToAxis:!1,sensitivity:1,eventsTarget:"container",thresholdDelta:null,thresholdTime:null}}),t.mousewheel={enabled:!1};let o,c=u();const h=[];function m(){t.enabled&&(t.mouseEntered=!0)}function f(){t.enabled&&(t.mouseEntered=!1)}function g(e){return!(t.params.mousewheel.thresholdDelta&&e.delta<t.params.mousewheel.thresholdDelta)&&(!(t.params.mousewheel.thresholdTime&&u()-c<t.params.mousewheel.thresholdTime)&&(e.delta>=6&&u()-c<60||(e.direction<0?t.isEnd&&!t.params.loop||t.animating||(t.slideNext(),i("scroll",e.raw)):t.isBeginning&&!t.params.loop||t.animating||(t.slidePrev(),i("scroll",e.raw)),c=(new n.Date).getTime(),!1)))}function v(e){let s=e,a=!0;if(!t.enabled)return;const r=t.params.mousewheel;t.params.cssMode&&s.preventDefault();let n=t.\$el;if("container"!==t.params.mousewheel.eventsTarget&&(n=d(t.params.mousewheel.eventsTarget)),!t.mouseEntered&&!n[0].contains(s.target)&&!r.releaseOnEdges)return!0;s.originalEvent&&(s=s.originalEvent);let c=0;const m=t.rtlTranslate?-1:1,f=function(e){let t=0,s=0,a=0,i=0;return"detail"in e&&(s=e.detail),"wheelDelta"in e&&(s=-e.wheelDelta/120),"wheelDeltaY"in e&&(s=-e.wheelDeltaY/120),"wheelDeltaX"in e&&(t=-e.wheelDeltaX/120),"axis"in e&&e.axis===e.HORIZONTAL_AXIS&&(t=s,s=0),a=10*t,i=10*s,"deltaY"in e&&(i=e.deltaY),"deltaX"in e&&(a=e.deltaX),e.shiftKey&&!a&&(a=i,i=0),(a||i)&&e.deltaMode&&(1===e.deltaMode?(a*=40,i*=40):(a*=800,i*=800)),a&&!t&&(t=a<1?-1:1),i&&!s&&(s=i<1?-1:1),{spinX:t,spinY:s,pixelX:a,pixelY:i}}(s);if(r.forceToAxis)if(t.isHorizontal()){if(!(Math.abs(f.pixelX)>Math.abs(f.pixelY)))return!0;c=-f.pixelX*m}else{if(!(Math.abs(f.pixelY)>Math.abs(f.pixelX)))return!0;c=-f.pixelY}else c=Math.abs(f.pixelX)>Math.abs(f.pixelY)?-f.pixelX*m:-f.pixelY;if(0===c)return!0;r.invert&&(c=-c);let v=t.getTranslate()+c*r.sensitivity;if(v>=t.minTranslate()&&(v=t.minTranslate()),v<=t.maxTranslate()&&(v=t.maxTranslate()),a=!!t.params.loop||!(v===t.minTranslate()||v===t.maxTranslate()),a&&t.params.nested&&s.stopPropagation(),t.params.freeMode&&t.params.freeMode.enabled){const e={time:u(),delta:Math.abs(c),direction:Math.sign(c)},a=o&&e.time<o.time+500&&e.delta<=o.delta&&e.direction===o.direction;if(!a){o=void 0,t.params.loop&&t.loopFix();let n=t.getTranslate()+c*r.sensitivity;const d=t.isBeginning,u=t.isEnd;if(n>=t.minTranslate()&&(n=t.minTranslate()),n<=t.maxTranslate()&&(n=t.maxTranslate()),t.setTransition(0),t.setTranslate(n),t.updateProgress(),t.updateActiveIndex(),t.updateSlidesClasses(),(!d&&t.isBeginning||!u&&t.isEnd)&&t.updateSlidesClasses(),t.params.freeMode.sticky){clearTimeout(l),l=void 0,h.length>=15&&h.shift();const s=h.length?h[h.length-1]:void 0,a=h[0];if(h.push(e),s&&(e.delta>s.delta||e.direction!==s.direction))h.splice(0);else if(h.length>=15&&e.time-a.time<500&&a.delta-e.delta>=1&&e.delta<=6){const s=c>0?.8:.2;o=e,h.splice(0),l=p((()=>{t.slideToClosest(t.params.speed,!0,void 0,s)}),0)}l||(l=p((()=>{o=e,h.splice(0),t.slideToClosest(t.params.speed,!0,void 0,.5)}),500))}if(a||i("scroll",s),t.params.autoplay&&t.params.autoplayDisableOnInteraction&&t.autoplay.stop(),n===t.minTranslate()||n===t.maxTranslate())return!0}}else{const s={time:u(),delta:Math.abs(c),direction:Math.sign(c),raw:e};h.length>=2&&h.shift();const a=h.length?h[h.length-1]:void 0;if(h.push(s),a?(s.direction!==a.direction||s.delta>a.delta||s.time>a.time+150)&&g(s):g(s),function(e){const s=t.params.mousewheel;if(e.direction<0){if(t.isEnd&&!t.params.loop&&s.releaseOnEdges)return!0}else if(t.isBeginning&&!t.params.loop&&s.releaseOnEdges)return!0;return!1}(s))return!0}return s.preventDefault?s.preventDefault():s.returnValue=!1,!1}function w(e){let s=t.\$el;"container"!==t.params.mousewheel.eventsTarget&&(s=d(t.params.mousewheel.eventsTarget)),s[e]("mouseenter",m),s[e]("mouseleave",f),s[e]("wheel",v)}function b(){return t.params.cssMode?(t.wrapperEl.removeEventListener("wheel",v),!0):!t.mousewheel.enabled&&(w("on"),t.mousewheel.enabled=!0,!0)}function x(){return t.params.cssMode?(t.wrapperEl.addEventListener(event,v),!0):!!t.mousewheel.enabled&&(w("off"),t.mousewheel.enabled=!1,!0)}a("init",(()=>{!t.params.mousewheel.enabled&&t.params.cssMode&&x(),t.params.mousewheel.enabled&&b()})),a("destroy",(()=>{t.params.cssMode&&b(),t.mousewheel.enabled&&x()})),Object.assign(t.mousewheel,{enable:b,disable:x})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;function r(e){let s;return e&&(s=d(e),t.params.uniqueNavElements&&"string"==typeof e&&s.length>1&&1===t.\$el.find(e).length&&(s=t.\$el.find(e))),s}function n(e,s){const a=t.params.navigation;e&&e.length>0&&(e[s?"addClass":"removeClass"](a.disabledClass),e[0]&&"BUTTON"===e[0].tagName&&(e[0].disabled=s),t.params.watchOverflow&&t.enabled&&e[t.isLocked?"addClass":"removeClass"](a.lockClass))}function l(){if(t.params.loop)return;const{\$nextEl:e,\$prevEl:s}=t.navigation;n(s,t.isBeginning&&!t.params.rewind),n(e,t.isEnd&&!t.params.rewind)}function o(e){e.preventDefault(),(!t.isBeginning||t.params.loop||t.params.rewind)&&(t.slidePrev(),i("navigationPrev"))}function c(e){e.preventDefault(),(!t.isEnd||t.params.loop||t.params.rewind)&&(t.slideNext(),i("navigationNext"))}function p(){const e=t.params.navigation;if(t.params.navigation=F(t,t.originalParams.navigation,t.params.navigation,{nextEl:"swiper-button-next",prevEl:"swiper-button-prev"}),!e.nextEl&&!e.prevEl)return;const s=r(e.nextEl),a=r(e.prevEl);s&&s.length>0&&s.on("click",c),a&&a.length>0&&a.on("click",o),Object.assign(t.navigation,{\$nextEl:s,nextEl:s&&s[0],\$prevEl:a,prevEl:a&&a[0]}),t.enabled||(s&&s.addClass(e.lockClass),a&&a.addClass(e.lockClass))}function u(){const{\$nextEl:e,\$prevEl:s}=t.navigation;e&&e.length&&(e.off("click",c),e.removeClass(t.params.navigation.disabledClass)),s&&s.length&&(s.off("click",o),s.removeClass(t.params.navigation.disabledClass))}s({navigation:{nextEl:null,prevEl:null,hideOnClick:!1,disabledClass:"swiper-button-disabled",hiddenClass:"swiper-button-hidden",lockClass:"swiper-button-lock",navigationDisabledClass:"swiper-navigation-disabled"}}),t.navigation={nextEl:null,\$nextEl:null,prevEl:null,\$prevEl:null},a("init",(()=>{!1===t.params.navigation.enabled?h():(p(),l())})),a("toEdge fromEdge lock unlock",(()=>{l()})),a("destroy",(()=>{u()})),a("enable disable",(()=>{const{\$nextEl:e,\$prevEl:s}=t.navigation;e&&e[t.enabled?"removeClass":"addClass"](t.params.navigation.lockClass),s&&s[t.enabled?"removeClass":"addClass"](t.params.navigation.lockClass)})),a("click",((e,s)=>{const{\$nextEl:a,\$prevEl:r}=t.navigation,n=s.target;if(t.params.navigation.hideOnClick&&!d(n).is(r)&&!d(n).is(a)){if(t.pagination&&t.params.pagination&&t.params.pagination.clickable&&(t.pagination.el===n||t.pagination.el.contains(n)))return;let e;a?e=a.hasClass(t.params.navigation.hiddenClass):r&&(e=r.hasClass(t.params.navigation.hiddenClass)),i(!0===e?"navigationShow":"navigationHide"),a&&a.toggleClass(t.params.navigation.hiddenClass),r&&r.toggleClass(t.params.navigation.hiddenClass)}}));const h=()=>{t.\$el.addClass(t.params.navigation.navigationDisabledClass),u()};Object.assign(t.navigation,{enable:()=>{t.\$el.removeClass(t.params.navigation.navigationDisabledClass),p(),l()},disable:h,update:l,init:p,destroy:u})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const r="swiper-pagination";let n;s({pagination:{el:null,bulletElement:"span",clickable:!1,hideOnClick:!1,renderBullet:null,renderProgressbar:null,renderFraction:null,renderCustom:null,progressbarOpposite:!1,type:"bullets",dynamicBullets:!1,dynamicMainBullets:1,formatFractionCurrent:e=>e,formatFractionTotal:e=>e,bulletClass:\`\${r}-bullet\`,bulletActiveClass:\`\${r}-bullet-active\`,modifierClass:\`\${r}-\`,currentClass:\`\${r}-current\`,totalClass:\`\${r}-total\`,hiddenClass:\`\${r}-hidden\`,progressbarFillClass:\`\${r}-progressbar-fill\`,progressbarOppositeClass:\`\${r}-progressbar-opposite\`,clickableClass:\`\${r}-clickable\`,lockClass:\`\${r}-lock\`,horizontalClass:\`\${r}-horizontal\`,verticalClass:\`\${r}-vertical\`,paginationDisabledClass:\`\${r}-disabled\`}}),t.pagination={el:null,\$el:null,bullets:[]};let l=0;function o(){return!t.params.pagination.el||!t.pagination.el||!t.pagination.\$el||0===t.pagination.\$el.length}function c(e,s){const{bulletActiveClass:a}=t.params.pagination;e[s]().addClass(\`\${a}-\${s}\`)[s]().addClass(\`\${a}-\${s}-\${s}\`)}function p(){const e=t.rtl,s=t.params.pagination;if(o())return;const a=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length,r=t.pagination.\$el;let p;const u=t.params.loop?Math.ceil((a-2*t.loopedSlides)/t.params.slidesPerGroup):t.snapGrid.length;if(t.params.loop?(p=Math.ceil((t.activeIndex-t.loopedSlides)/t.params.slidesPerGroup),p>a-1-2*t.loopedSlides&&(p-=a-2*t.loopedSlides),p>u-1&&(p-=u),p<0&&"bullets"!==t.params.paginationType&&(p=u+p)):p=void 0!==t.snapIndex?t.snapIndex:t.activeIndex||0,"bullets"===s.type&&t.pagination.bullets&&t.pagination.bullets.length>0){const a=t.pagination.bullets;let i,o,u;if(s.dynamicBullets&&(n=a.eq(0)[t.isHorizontal()?"outerWidth":"outerHeight"](!0),r.css(t.isHorizontal()?"width":"height",n*(s.dynamicMainBullets+4)+"px"),s.dynamicMainBullets>1&&void 0!==t.previousIndex&&(l+=p-(t.previousIndex-t.loopedSlides||0),l>s.dynamicMainBullets-1?l=s.dynamicMainBullets-1:l<0&&(l=0)),i=Math.max(p-l,0),o=i+(Math.min(a.length,s.dynamicMainBullets)-1),u=(o+i)/2),a.removeClass(["","-next","-next-next","-prev","-prev-prev","-main"].map((e=>\`\${s.bulletActiveClass}\${e}\`)).join(" ")),r.length>1)a.each((e=>{const t=d(e),a=t.index();a===p&&t.addClass(s.bulletActiveClass),s.dynamicBullets&&(a>=i&&a<=o&&t.addClass(\`\${s.bulletActiveClass}-main\`),a===i&&c(t,"prev"),a===o&&c(t,"next"))}));else{const e=a.eq(p),r=e.index();if(e.addClass(s.bulletActiveClass),s.dynamicBullets){const e=a.eq(i),n=a.eq(o);for(let e=i;e<=o;e+=1)a.eq(e).addClass(\`\${s.bulletActiveClass}-main\`);if(t.params.loop)if(r>=a.length){for(let e=s.dynamicMainBullets;e>=0;e-=1)a.eq(a.length-e).addClass(\`\${s.bulletActiveClass}-main\`);a.eq(a.length-s.dynamicMainBullets-1).addClass(\`\${s.bulletActiveClass}-prev\`)}else c(e,"prev"),c(n,"next");else c(e,"prev"),c(n,"next")}}if(s.dynamicBullets){const i=Math.min(a.length,s.dynamicMainBullets+4),r=(n*i-n)/2-u*n,l=e?"right":"left";a.css(t.isHorizontal()?l:"top",\`\${r}px\`)}}if("fraction"===s.type&&(r.find(U(s.currentClass)).text(s.formatFractionCurrent(p+1)),r.find(U(s.totalClass)).text(s.formatFractionTotal(u))),"progressbar"===s.type){let e;e=s.progressbarOpposite?t.isHorizontal()?"vertical":"horizontal":t.isHorizontal()?"horizontal":"vertical";const a=(p+1)/u;let i=1,n=1;"horizontal"===e?i=a:n=a,r.find(U(s.progressbarFillClass)).transform(\`translate3d(0,0,0) scaleX(\${i}) scaleY(\${n})\`).transition(t.params.speed)}"custom"===s.type&&s.renderCustom?(r.html(s.renderCustom(t,p+1,u)),i("paginationRender",r[0])):i("paginationUpdate",r[0]),t.params.watchOverflow&&t.enabled&&r[t.isLocked?"addClass":"removeClass"](s.lockClass)}function u(){const e=t.params.pagination;if(o())return;const s=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length,a=t.pagination.\$el;let r="";if("bullets"===e.type){let i=t.params.loop?Math.ceil((s-2*t.loopedSlides)/t.params.slidesPerGroup):t.snapGrid.length;t.params.freeMode&&t.params.freeMode.enabled&&!t.params.loop&&i>s&&(i=s);for(let s=0;s<i;s+=1)e.renderBullet?r+=e.renderBullet.call(t,s,e.bulletClass):r+=\`<\${e.bulletElement} class="\${e.bulletClass}"></\${e.bulletElement}>\`;a.html(r),t.pagination.bullets=a.find(U(e.bulletClass))}"fraction"===e.type&&(r=e.renderFraction?e.renderFraction.call(t,e.currentClass,e.totalClass):\`<span class="\${e.currentClass}"></span> / <span class="\${e.totalClass}"></span>\`,a.html(r)),"progressbar"===e.type&&(r=e.renderProgressbar?e.renderProgressbar.call(t,e.progressbarFillClass):\`<span class="\${e.progressbarFillClass}"></span>\`,a.html(r)),"custom"!==e.type&&i("paginationRender",t.pagination.\$el[0])}function h(){t.params.pagination=F(t,t.originalParams.pagination,t.params.pagination,{el:"swiper-pagination"});const e=t.params.pagination;if(!e.el)return;let s=d(e.el);0!==s.length&&(t.params.uniqueNavElements&&"string"==typeof e.el&&s.length>1&&(s=t.\$el.find(e.el),s.length>1&&(s=s.filter((e=>d(e).parents(".swiper")[0]===t.el)))),"bullets"===e.type&&e.clickable&&s.addClass(e.clickableClass),s.addClass(e.modifierClass+e.type),s.addClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),"bullets"===e.type&&e.dynamicBullets&&(s.addClass(\`\${e.modifierClass}\${e.type}-dynamic\`),l=0,e.dynamicMainBullets<1&&(e.dynamicMainBullets=1)),"progressbar"===e.type&&e.progressbarOpposite&&s.addClass(e.progressbarOppositeClass),e.clickable&&s.on("click",U(e.bulletClass),(function(e){e.preventDefault();let s=d(this).index()*t.params.slidesPerGroup;t.params.loop&&(s+=t.loopedSlides),t.slideTo(s)})),Object.assign(t.pagination,{\$el:s,el:s[0]}),t.enabled||s.addClass(e.lockClass))}function m(){const e=t.params.pagination;if(o())return;const s=t.pagination.\$el;s.removeClass(e.hiddenClass),s.removeClass(e.modifierClass+e.type),s.removeClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),t.pagination.bullets&&t.pagination.bullets.removeClass&&t.pagination.bullets.removeClass(e.bulletActiveClass),e.clickable&&s.off("click",U(e.bulletClass))}a("init",(()=>{!1===t.params.pagination.enabled?f():(h(),u(),p())})),a("activeIndexChange",(()=>{(t.params.loop||void 0===t.snapIndex)&&p()})),a("snapIndexChange",(()=>{t.params.loop||p()})),a("slidesLengthChange",(()=>{t.params.loop&&(u(),p())})),a("snapGridLengthChange",(()=>{t.params.loop||(u(),p())})),a("destroy",(()=>{m()})),a("enable disable",(()=>{const{\$el:e}=t.pagination;e&&e[t.enabled?"removeClass":"addClass"](t.params.pagination.lockClass)})),a("lock unlock",(()=>{p()})),a("click",((e,s)=>{const a=s.target,{\$el:r}=t.pagination;if(t.params.pagination.el&&t.params.pagination.hideOnClick&&r&&r.length>0&&!d(a).hasClass(t.params.pagination.bulletClass)){if(t.navigation&&(t.navigation.nextEl&&a===t.navigation.nextEl||t.navigation.prevEl&&a===t.navigation.prevEl))return;const e=r.hasClass(t.params.pagination.hiddenClass);i(!0===e?"paginationShow":"paginationHide"),r.toggleClass(t.params.pagination.hiddenClass)}}));const f=()=>{t.\$el.addClass(t.params.pagination.paginationDisabledClass),t.pagination.\$el&&t.pagination.\$el.addClass(t.params.pagination.paginationDisabledClass),m()};Object.assign(t.pagination,{enable:()=>{t.\$el.removeClass(t.params.pagination.paginationDisabledClass),t.pagination.\$el&&t.pagination.\$el.removeClass(t.params.pagination.paginationDisabledClass),h(),u(),p()},disable:f,render:u,update:p,init:h,destroy:m})},function(e){let{swiper:t,extendParams:s,on:i,emit:r}=e;const n=a();let l,o,c,u,h=!1,m=null,f=null;function g(){if(!t.params.scrollbar.el||!t.scrollbar.el)return;const{scrollbar:e,rtlTranslate:s,progress:a}=t,{\$dragEl:i,\$el:r}=e,n=t.params.scrollbar;let l=o,d=(c-o)*a;s?(d=-d,d>0?(l=o-d,d=0):-d+o>c&&(l=c+d)):d<0?(l=o+d,d=0):d+o>c&&(l=c-d),t.isHorizontal()?(i.transform(\`translate3d(\${d}px, 0, 0)\`),i[0].style.width=\`\${l}px\`):(i.transform(\`translate3d(0px, \${d}px, 0)\`),i[0].style.height=\`\${l}px\`),n.hide&&(clearTimeout(m),r[0].style.opacity=1,m=setTimeout((()=>{r[0].style.opacity=0,r.transition(400)}),1e3))}function v(){if(!t.params.scrollbar.el||!t.scrollbar.el)return;const{scrollbar:e}=t,{\$dragEl:s,\$el:a}=e;s[0].style.width="",s[0].style.height="",c=t.isHorizontal()?a[0].offsetWidth:a[0].offsetHeight,u=t.size/(t.virtualSize+t.params.slidesOffsetBefore-(t.params.centeredSlides?t.snapGrid[0]:0)),o="auto"===t.params.scrollbar.dragSize?c*u:parseInt(t.params.scrollbar.dragSize,10),t.isHorizontal()?s[0].style.width=\`\${o}px\`:s[0].style.height=\`\${o}px\`,a[0].style.display=u>=1?"none":"",t.params.scrollbar.hide&&(a[0].style.opacity=0),t.params.watchOverflow&&t.enabled&&e.\$el[t.isLocked?"addClass":"removeClass"](t.params.scrollbar.lockClass)}function w(e){return t.isHorizontal()?"touchstart"===e.type||"touchmove"===e.type?e.targetTouches[0].clientX:e.clientX:"touchstart"===e.type||"touchmove"===e.type?e.targetTouches[0].clientY:e.clientY}function b(e){const{scrollbar:s,rtlTranslate:a}=t,{\$el:i}=s;let r;r=(w(e)-i.offset()[t.isHorizontal()?"left":"top"]-(null!==l?l:o/2))/(c-o),r=Math.max(Math.min(r,1),0),a&&(r=1-r);const n=t.minTranslate()+(t.maxTranslate()-t.minTranslate())*r;t.updateProgress(n),t.setTranslate(n),t.updateActiveIndex(),t.updateSlidesClasses()}function x(e){const s=t.params.scrollbar,{scrollbar:a,\$wrapperEl:i}=t,{\$el:n,\$dragEl:o}=a;h=!0,l=e.target===o[0]||e.target===o?w(e)-e.target.getBoundingClientRect()[t.isHorizontal()?"left":"top"]:null,e.preventDefault(),e.stopPropagation(),i.transition(100),o.transition(100),b(e),clearTimeout(f),n.transition(0),s.hide&&n.css("opacity",1),t.params.cssMode&&t.\$wrapperEl.css("scroll-snap-type","none"),r("scrollbarDragStart",e)}function y(e){const{scrollbar:s,\$wrapperEl:a}=t,{\$el:i,\$dragEl:n}=s;h&&(e.preventDefault?e.preventDefault():e.returnValue=!1,b(e),a.transition(0),i.transition(0),n.transition(0),r("scrollbarDragMove",e))}function E(e){const s=t.params.scrollbar,{scrollbar:a,\$wrapperEl:i}=t,{\$el:n}=a;h&&(h=!1,t.params.cssMode&&(t.\$wrapperEl.css("scroll-snap-type",""),i.transition("")),s.hide&&(clearTimeout(f),f=p((()=>{n.css("opacity",0),n.transition(400)}),1e3)),r("scrollbarDragEnd",e),s.snapOnRelease&&t.slideToClosest())}function C(e){const{scrollbar:s,touchEventsTouch:a,touchEventsDesktop:i,params:r,support:l}=t,o=s.\$el;if(!o)return;const d=o[0],c=!(!l.passiveListener||!r.passiveListeners)&&{passive:!1,capture:!1},p=!(!l.passiveListener||!r.passiveListeners)&&{passive:!0,capture:!1};if(!d)return;const u="on"===e?"addEventListener":"removeEventListener";l.touch?(d[u](a.start,x,c),d[u](a.move,y,c),d[u](a.end,E,p)):(d[u](i.start,x,c),n[u](i.move,y,c),n[u](i.end,E,p))}function T(){const{scrollbar:e,\$el:s}=t;t.params.scrollbar=F(t,t.originalParams.scrollbar,t.params.scrollbar,{el:"swiper-scrollbar"});const a=t.params.scrollbar;if(!a.el)return;let i=d(a.el);t.params.uniqueNavElements&&"string"==typeof a.el&&i.length>1&&1===s.find(a.el).length&&(i=s.find(a.el)),i.addClass(t.isHorizontal()?a.horizontalClass:a.verticalClass);let r=i.find(\`.\${t.params.scrollbar.dragClass}\`);0===r.length&&(r=d(\`<div class="\${t.params.scrollbar.dragClass}"></div>\`),i.append(r)),Object.assign(e,{\$el:i,el:i[0],\$dragEl:r,dragEl:r[0]}),a.draggable&&t.params.scrollbar.el&&t.scrollbar.el&&C("on"),i&&i[t.enabled?"removeClass":"addClass"](t.params.scrollbar.lockClass)}function \$(){const e=t.params.scrollbar,s=t.scrollbar.\$el;s&&s.removeClass(t.isHorizontal()?e.horizontalClass:e.verticalClass),t.params.scrollbar.el&&t.scrollbar.el&&C("off")}s({scrollbar:{el:null,dragSize:"auto",hide:!1,draggable:!1,snapOnRelease:!0,lockClass:"swiper-scrollbar-lock",dragClass:"swiper-scrollbar-drag",scrollbarDisabledClass:"swiper-scrollbar-disabled",horizontalClass:"swiper-scrollbar-horizontal",verticalClass:"swiper-scrollbar-vertical"}}),t.scrollbar={el:null,dragEl:null,\$el:null,\$dragEl:null},i("init",(()=>{!1===t.params.scrollbar.enabled?S():(T(),v(),g())})),i("update resize observerUpdate lock unlock",(()=>{v()})),i("setTranslate",(()=>{g()})),i("setTransition",((e,s)=>{!function(e){t.params.scrollbar.el&&t.scrollbar.el&&t.scrollbar.\$dragEl.transition(e)}(s)})),i("enable disable",(()=>{const{\$el:e}=t.scrollbar;e&&e[t.enabled?"removeClass":"addClass"](t.params.scrollbar.lockClass)})),i("destroy",(()=>{\$()}));const S=()=>{t.\$el.addClass(t.params.scrollbar.scrollbarDisabledClass),t.scrollbar.\$el&&t.scrollbar.\$el.addClass(t.params.scrollbar.scrollbarDisabledClass),\$()};Object.assign(t.scrollbar,{enable:()=>{t.\$el.removeClass(t.params.scrollbar.scrollbarDisabledClass),t.scrollbar.\$el&&t.scrollbar.\$el.removeClass(t.params.scrollbar.scrollbarDisabledClass),T(),v(),g()},disable:S,updateSize:v,setTranslate:g,init:T,destroy:\$})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({parallax:{enabled:!1}});const i=(e,s)=>{const{rtl:a}=t,i=d(e),r=a?-1:1,n=i.attr("data-swiper-parallax")||"0";let l=i.attr("data-swiper-parallax-x"),o=i.attr("data-swiper-parallax-y");const c=i.attr("data-swiper-parallax-scale"),p=i.attr("data-swiper-parallax-opacity");if(l||o?(l=l||"0",o=o||"0"):t.isHorizontal()?(l=n,o="0"):(o=n,l="0"),l=l.indexOf("%")>=0?parseInt(l,10)*s*r+"%":l*s*r+"px",o=o.indexOf("%")>=0?parseInt(o,10)*s+"%":o*s+"px",null!=p){const e=p-(p-1)*(1-Math.abs(s));i[0].style.opacity=e}if(null==c)i.transform(\`translate3d(\${l}, \${o}, 0px)\`);else{const e=c-(c-1)*(1-Math.abs(s));i.transform(\`translate3d(\${l}, \${o}, 0px) scale(\${e})\`)}},r=()=>{const{\$el:e,slides:s,progress:a,snapGrid:r}=t;e.children("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e=>{i(e,a)})),s.each(((e,s)=>{let n=e.progress;t.params.slidesPerGroup>1&&"auto"!==t.params.slidesPerView&&(n+=Math.ceil(s/2)-a*(r.length-1)),n=Math.min(Math.max(n,-1),1),d(e).find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((e=>{i(e,n)}))}))};a("beforeInit",(()=>{t.params.parallax.enabled&&(t.params.watchSlidesProgress=!0,t.originalParams.watchSlidesProgress=!0)})),a("init",(()=>{t.params.parallax.enabled&&r()})),a("setTranslate",(()=>{t.params.parallax.enabled&&r()})),a("setTransition",((e,s)=>{t.params.parallax.enabled&&function(e){void 0===e&&(e=t.params.speed);const{\$el:s}=t;s.find("[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]").each((t=>{const s=d(t);let a=parseInt(s.attr("data-swiper-parallax-duration"),10)||e;0===e&&(a=0),s.transition(a)}))}(s)}))},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;const n=r();s({zoom:{enabled:!1,maxRatio:3,minRatio:1,toggle:!0,containerClass:"swiper-zoom-container",zoomedSlideClass:"swiper-slide-zoomed"}}),t.zoom={enabled:!1};let l,o,c,p=1,u=!1;const m={\$slideEl:void 0,slideWidth:void 0,slideHeight:void 0,\$imageEl:void 0,\$imageWrapEl:void 0,maxRatio:3},f={isTouched:void 0,isMoved:void 0,currentX:void 0,currentY:void 0,minX:void 0,minY:void 0,maxX:void 0,maxY:void 0,width:void 0,height:void 0,startX:void 0,startY:void 0,touchesStart:{},touchesCurrent:{}},g={x:void 0,y:void 0,prevPositionX:void 0,prevPositionY:void 0,prevTime:void 0};let v=1;function w(e){if(e.targetTouches.length<2)return 1;const t=e.targetTouches[0].pageX,s=e.targetTouches[0].pageY,a=e.targetTouches[1].pageX,i=e.targetTouches[1].pageY;return Math.sqrt((a-t)**2+(i-s)**2)}function b(e){const s=t.support,a=t.params.zoom;if(o=!1,c=!1,!s.gestures){if("touchstart"!==e.type||"touchstart"===e.type&&e.targetTouches.length<2)return;o=!0,m.scaleStart=w(e)}m.\$slideEl&&m.\$slideEl.length||(m.\$slideEl=d(e.target).closest(\`.\${t.params.slideClass}\`),0===m.\$slideEl.length&&(m.\$slideEl=t.slides.eq(t.activeIndex)),m.\$imageEl=m.\$slideEl.find(\`.\${a.containerClass}\`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.\$imageWrapEl=m.\$imageEl.parent(\`.\${a.containerClass}\`),m.maxRatio=m.\$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,0!==m.\$imageWrapEl.length)?(m.\$imageEl&&m.\$imageEl.transition(0),u=!0):m.\$imageEl=void 0}function x(e){const s=t.support,a=t.params.zoom,i=t.zoom;if(!s.gestures){if("touchmove"!==e.type||"touchmove"===e.type&&e.targetTouches.length<2)return;c=!0,m.scaleMove=w(e)}m.\$imageEl&&0!==m.\$imageEl.length?(s.gestures?i.scale=e.scale*p:i.scale=m.scaleMove/m.scaleStart*p,i.scale>m.maxRatio&&(i.scale=m.maxRatio-1+(i.scale-m.maxRatio+1)**.5),i.scale<a.minRatio&&(i.scale=a.minRatio+1-(a.minRatio-i.scale+1)**.5),m.\$imageEl.transform(\`translate3d(0,0,0) scale(\${i.scale})\`)):"gesturechange"===e.type&&b(e)}function y(e){const s=t.device,a=t.support,i=t.params.zoom,r=t.zoom;if(!a.gestures){if(!o||!c)return;if("touchend"!==e.type||"touchend"===e.type&&e.changedTouches.length<2&&!s.android)return;o=!1,c=!1}m.\$imageEl&&0!==m.\$imageEl.length&&(r.scale=Math.max(Math.min(r.scale,m.maxRatio),i.minRatio),m.\$imageEl.transition(t.params.speed).transform(\`translate3d(0,0,0) scale(\${r.scale})\`),p=r.scale,u=!1,1===r.scale&&(m.\$slideEl=void 0))}function E(e){const s=t.zoom;if(!m.\$imageEl||0===m.\$imageEl.length)return;if(t.allowClick=!1,!f.isTouched||!m.\$slideEl)return;f.isMoved||(f.width=m.\$imageEl[0].offsetWidth,f.height=m.\$imageEl[0].offsetHeight,f.startX=h(m.\$imageWrapEl[0],"x")||0,f.startY=h(m.\$imageWrapEl[0],"y")||0,m.slideWidth=m.\$slideEl[0].offsetWidth,m.slideHeight=m.\$slideEl[0].offsetHeight,m.\$imageWrapEl.transition(0));const a=f.width*s.scale,i=f.height*s.scale;if(!(a<m.slideWidth&&i<m.slideHeight)){if(f.minX=Math.min(m.slideWidth/2-a/2,0),f.maxX=-f.minX,f.minY=Math.min(m.slideHeight/2-i/2,0),f.maxY=-f.minY,f.touchesCurrent.x="touchmove"===e.type?e.targetTouches[0].pageX:e.pageX,f.touchesCurrent.y="touchmove"===e.type?e.targetTouches[0].pageY:e.pageY,!f.isMoved&&!u){if(t.isHorizontal()&&(Math.floor(f.minX)===Math.floor(f.startX)&&f.touchesCurrent.x<f.touchesStart.x||Math.floor(f.maxX)===Math.floor(f.startX)&&f.touchesCurrent.x>f.touchesStart.x))return void(f.isTouched=!1);if(!t.isHorizontal()&&(Math.floor(f.minY)===Math.floor(f.startY)&&f.touchesCurrent.y<f.touchesStart.y||Math.floor(f.maxY)===Math.floor(f.startY)&&f.touchesCurrent.y>f.touchesStart.y))return void(f.isTouched=!1)}e.cancelable&&e.preventDefault(),e.stopPropagation(),f.isMoved=!0,f.currentX=f.touchesCurrent.x-f.touchesStart.x+f.startX,f.currentY=f.touchesCurrent.y-f.touchesStart.y+f.startY,f.currentX<f.minX&&(f.currentX=f.minX+1-(f.minX-f.currentX+1)**.8),f.currentX>f.maxX&&(f.currentX=f.maxX-1+(f.currentX-f.maxX+1)**.8),f.currentY<f.minY&&(f.currentY=f.minY+1-(f.minY-f.currentY+1)**.8),f.currentY>f.maxY&&(f.currentY=f.maxY-1+(f.currentY-f.maxY+1)**.8),g.prevPositionX||(g.prevPositionX=f.touchesCurrent.x),g.prevPositionY||(g.prevPositionY=f.touchesCurrent.y),g.prevTime||(g.prevTime=Date.now()),g.x=(f.touchesCurrent.x-g.prevPositionX)/(Date.now()-g.prevTime)/2,g.y=(f.touchesCurrent.y-g.prevPositionY)/(Date.now()-g.prevTime)/2,Math.abs(f.touchesCurrent.x-g.prevPositionX)<2&&(g.x=0),Math.abs(f.touchesCurrent.y-g.prevPositionY)<2&&(g.y=0),g.prevPositionX=f.touchesCurrent.x,g.prevPositionY=f.touchesCurrent.y,g.prevTime=Date.now(),m.\$imageWrapEl.transform(\`translate3d(\${f.currentX}px, \${f.currentY}px,0)\`)}}function C(){const e=t.zoom;m.\$slideEl&&t.previousIndex!==t.activeIndex&&(m.\$imageEl&&m.\$imageEl.transform("translate3d(0,0,0) scale(1)"),m.\$imageWrapEl&&m.\$imageWrapEl.transform("translate3d(0,0,0)"),e.scale=1,p=1,m.\$slideEl=void 0,m.\$imageEl=void 0,m.\$imageWrapEl=void 0)}function T(e){const s=t.zoom,a=t.params.zoom;if(m.\$slideEl||(e&&e.target&&(m.\$slideEl=d(e.target).closest(\`.\${t.params.slideClass}\`)),m.\$slideEl||(t.params.virtual&&t.params.virtual.enabled&&t.virtual?m.\$slideEl=t.\$wrapperEl.children(\`.\${t.params.slideActiveClass}\`):m.\$slideEl=t.slides.eq(t.activeIndex)),m.\$imageEl=m.\$slideEl.find(\`.\${a.containerClass}\`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.\$imageWrapEl=m.\$imageEl.parent(\`.\${a.containerClass}\`)),!m.\$imageEl||0===m.\$imageEl.length||!m.\$imageWrapEl||0===m.\$imageWrapEl.length)return;let i,r,l,o,c,u,h,g,v,w,b,x,y,E,C,T,\$,S;t.params.cssMode&&(t.wrapperEl.style.overflow="hidden",t.wrapperEl.style.touchAction="none"),m.\$slideEl.addClass(\`\${a.zoomedSlideClass}\`),void 0===f.touchesStart.x&&e?(i="touchend"===e.type?e.changedTouches[0].pageX:e.pageX,r="touchend"===e.type?e.changedTouches[0].pageY:e.pageY):(i=f.touchesStart.x,r=f.touchesStart.y),s.scale=m.\$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,p=m.\$imageWrapEl.attr("data-swiper-zoom")||a.maxRatio,e?(\$=m.\$slideEl[0].offsetWidth,S=m.\$slideEl[0].offsetHeight,l=m.\$slideEl.offset().left+n.scrollX,o=m.\$slideEl.offset().top+n.scrollY,c=l+\$/2-i,u=o+S/2-r,v=m.\$imageEl[0].offsetWidth,w=m.\$imageEl[0].offsetHeight,b=v*s.scale,x=w*s.scale,y=Math.min(\$/2-b/2,0),E=Math.min(S/2-x/2,0),C=-y,T=-E,h=c*s.scale,g=u*s.scale,h<y&&(h=y),h>C&&(h=C),g<E&&(g=E),g>T&&(g=T)):(h=0,g=0),m.\$imageWrapEl.transition(300).transform(\`translate3d(\${h}px, \${g}px,0)\`),m.\$imageEl.transition(300).transform(\`translate3d(0,0,0) scale(\${s.scale})\`)}function \$(){const e=t.zoom,s=t.params.zoom;m.\$slideEl||(t.params.virtual&&t.params.virtual.enabled&&t.virtual?m.\$slideEl=t.\$wrapperEl.children(\`.\${t.params.slideActiveClass}\`):m.\$slideEl=t.slides.eq(t.activeIndex),m.\$imageEl=m.\$slideEl.find(\`.\${s.containerClass}\`).eq(0).find("picture, img, svg, canvas, .swiper-zoom-target").eq(0),m.\$imageWrapEl=m.\$imageEl.parent(\`.\${s.containerClass}\`)),m.\$imageEl&&0!==m.\$imageEl.length&&m.\$imageWrapEl&&0!==m.\$imageWrapEl.length&&(t.params.cssMode&&(t.wrapperEl.style.overflow="",t.wrapperEl.style.touchAction=""),e.scale=1,p=1,m.\$imageWrapEl.transition(300).transform("translate3d(0,0,0)"),m.\$imageEl.transition(300).transform("translate3d(0,0,0) scale(1)"),m.\$slideEl.removeClass(\`\${s.zoomedSlideClass}\`),m.\$slideEl=void 0)}function S(e){const s=t.zoom;s.scale&&1!==s.scale?\$():T(e)}function M(){const e=t.support;return{passiveListener:!("touchstart"!==t.touchEvents.start||!e.passiveListener||!t.params.passiveListeners)&&{passive:!0,capture:!1},activeListenerWithCapture:!e.passiveListener||{passive:!1,capture:!0}}}function P(){return\`.\${t.params.slideClass}\`}function k(e){const{passiveListener:s}=M(),a=P();t.\$wrapperEl[e]("gesturestart",a,b,s),t.\$wrapperEl[e]("gesturechange",a,x,s),t.\$wrapperEl[e]("gestureend",a,y,s)}function z(){l||(l=!0,k("on"))}function L(){l&&(l=!1,k("off"))}function O(){const e=t.zoom;if(e.enabled)return;e.enabled=!0;const s=t.support,{passiveListener:a,activeListenerWithCapture:i}=M(),r=P();s.gestures?(t.\$wrapperEl.on(t.touchEvents.start,z,a),t.\$wrapperEl.on(t.touchEvents.end,L,a)):"touchstart"===t.touchEvents.start&&(t.\$wrapperEl.on(t.touchEvents.start,r,b,a),t.\$wrapperEl.on(t.touchEvents.move,r,x,i),t.\$wrapperEl.on(t.touchEvents.end,r,y,a),t.touchEvents.cancel&&t.\$wrapperEl.on(t.touchEvents.cancel,r,y,a)),t.\$wrapperEl.on(t.touchEvents.move,\`.\${t.params.zoom.containerClass}\`,E,i)}function I(){const e=t.zoom;if(!e.enabled)return;const s=t.support;e.enabled=!1;const{passiveListener:a,activeListenerWithCapture:i}=M(),r=P();s.gestures?(t.\$wrapperEl.off(t.touchEvents.start,z,a),t.\$wrapperEl.off(t.touchEvents.end,L,a)):"touchstart"===t.touchEvents.start&&(t.\$wrapperEl.off(t.touchEvents.start,r,b,a),t.\$wrapperEl.off(t.touchEvents.move,r,x,i),t.\$wrapperEl.off(t.touchEvents.end,r,y,a),t.touchEvents.cancel&&t.\$wrapperEl.off(t.touchEvents.cancel,r,y,a)),t.\$wrapperEl.off(t.touchEvents.move,\`.\${t.params.zoom.containerClass}\`,E,i)}Object.defineProperty(t.zoom,"scale",{get:()=>v,set(e){if(v!==e){const t=m.\$imageEl?m.\$imageEl[0]:void 0,s=m.\$slideEl?m.\$slideEl[0]:void 0;i("zoomChange",e,t,s)}v=e}}),a("init",(()=>{t.params.zoom.enabled&&O()})),a("destroy",(()=>{I()})),a("touchStart",((e,s)=>{t.zoom.enabled&&function(e){const s=t.device;m.\$imageEl&&0!==m.\$imageEl.length&&(f.isTouched||(s.android&&e.cancelable&&e.preventDefault(),f.isTouched=!0,f.touchesStart.x="touchstart"===e.type?e.targetTouches[0].pageX:e.pageX,f.touchesStart.y="touchstart"===e.type?e.targetTouches[0].pageY:e.pageY))}(s)})),a("touchEnd",((e,s)=>{t.zoom.enabled&&function(){const e=t.zoom;if(!m.\$imageEl||0===m.\$imageEl.length)return;if(!f.isTouched||!f.isMoved)return f.isTouched=!1,void(f.isMoved=!1);f.isTouched=!1,f.isMoved=!1;let s=300,a=300;const i=g.x*s,r=f.currentX+i,n=g.y*a,l=f.currentY+n;0!==g.x&&(s=Math.abs((r-f.currentX)/g.x)),0!==g.y&&(a=Math.abs((l-f.currentY)/g.y));const o=Math.max(s,a);f.currentX=r,f.currentY=l;const d=f.width*e.scale,c=f.height*e.scale;f.minX=Math.min(m.slideWidth/2-d/2,0),f.maxX=-f.minX,f.minY=Math.min(m.slideHeight/2-c/2,0),f.maxY=-f.minY,f.currentX=Math.max(Math.min(f.currentX,f.maxX),f.minX),f.currentY=Math.max(Math.min(f.currentY,f.maxY),f.minY),m.\$imageWrapEl.transition(o).transform(\`translate3d(\${f.currentX}px, \${f.currentY}px,0)\`)}()})),a("doubleTap",((e,s)=>{!t.animating&&t.params.zoom.enabled&&t.zoom.enabled&&t.params.zoom.toggle&&S(s)})),a("transitionEnd",(()=>{t.zoom.enabled&&t.params.zoom.enabled&&C()})),a("slideChange",(()=>{t.zoom.enabled&&t.params.zoom.enabled&&t.params.cssMode&&C()})),Object.assign(t.zoom,{enable:O,disable:I,in:T,out:\$,toggle:S})},function(e){let{swiper:t,extendParams:s,on:a,emit:i}=e;s({lazy:{checkInView:!1,enabled:!1,loadPrevNext:!1,loadPrevNextAmount:1,loadOnTransitionStart:!1,scrollingElement:"",elementClass:"swiper-lazy",loadingClass:"swiper-lazy-loading",loadedClass:"swiper-lazy-loaded",preloaderClass:"swiper-lazy-preloader"}}),t.lazy={};let n=!1,l=!1;function o(e,s){void 0===s&&(s=!0);const a=t.params.lazy;if(void 0===e)return;if(0===t.slides.length)return;const r=t.virtual&&t.params.virtual.enabled?t.\$wrapperEl.children(\`.\${t.params.slideClass}[data-swiper-slide-index="\${e}"]\`):t.slides.eq(e),n=r.find(\`.\${a.elementClass}:not(.\${a.loadedClass}):not(.\${a.loadingClass})\`);!r.hasClass(a.elementClass)||r.hasClass(a.loadedClass)||r.hasClass(a.loadingClass)||n.push(r[0]),0!==n.length&&n.each((e=>{const n=d(e);n.addClass(a.loadingClass);const l=n.attr("data-background"),c=n.attr("data-src"),p=n.attr("data-srcset"),u=n.attr("data-sizes"),h=n.parent("picture");t.loadImage(n[0],c||l,p,u,!1,(()=>{if(null!=t&&t&&(!t||t.params)&&!t.destroyed){if(l?(n.css("background-image",\`url("\${l}")\`),n.removeAttr("data-background")):(p&&(n.attr("srcset",p),n.removeAttr("data-srcset")),u&&(n.attr("sizes",u),n.removeAttr("data-sizes")),h.length&&h.children("source").each((e=>{const t=d(e);t.attr("data-srcset")&&(t.attr("srcset",t.attr("data-srcset")),t.removeAttr("data-srcset"))})),c&&(n.attr("src",c),n.removeAttr("data-src"))),n.addClass(a.loadedClass).removeClass(a.loadingClass),r.find(\`.\${a.preloaderClass}\`).remove(),t.params.loop&&s){const e=r.attr("data-swiper-slide-index");if(r.hasClass(t.params.slideDuplicateClass)){o(t.\$wrapperEl.children(\`[data-swiper-slide-index="\${e}"]:not(.\${t.params.slideDuplicateClass})\`).index(),!1)}else{o(t.\$wrapperEl.children(\`.\${t.params.slideDuplicateClass}[data-swiper-slide-index="\${e}"]\`).index(),!1)}}i("lazyImageReady",r[0],n[0]),t.params.autoHeight&&t.updateAutoHeight()}})),i("lazyImageLoad",r[0],n[0])}))}function c(){const{\$wrapperEl:e,params:s,slides:a,activeIndex:i}=t,r=t.virtual&&s.virtual.enabled,n=s.lazy;let c=s.slidesPerView;function p(t){if(r){if(e.children(\`.\${s.slideClass}[data-swiper-slide-index="\${t}"]\`).length)return!0}else if(a[t])return!0;return!1}function u(e){return r?d(e).attr("data-swiper-slide-index"):d(e).index()}if("auto"===c&&(c=0),l||(l=!0),t.params.watchSlidesProgress)e.children(\`.\${s.slideVisibleClass}\`).each((e=>{o(r?d(e).attr("data-swiper-slide-index"):d(e).index())}));else if(c>1)for(let e=i;e<i+c;e+=1)p(e)&&o(e);else o(i);if(n.loadPrevNext)if(c>1||n.loadPrevNextAmount&&n.loadPrevNextAmount>1){const e=n.loadPrevNextAmount,t=Math.ceil(c),s=Math.min(i+t+Math.max(e,t),a.length),r=Math.max(i-Math.max(t,e),0);for(let e=i+t;e<s;e+=1)p(e)&&o(e);for(let e=r;e<i;e+=1)p(e)&&o(e)}else{const t=e.children(\`.\${s.slideNextClass}\`);t.length>0&&o(u(t));const a=e.children(\`.\${s.slidePrevClass}\`);a.length>0&&o(u(a))}}function p(){const e=r();if(!t||t.destroyed)return;const s=t.params.lazy.scrollingElement?d(t.params.lazy.scrollingElement):d(e),a=s[0]===e,i=a?e.innerWidth:s[0].offsetWidth,l=a?e.innerHeight:s[0].offsetHeight,o=t.\$el.offset(),{rtlTranslate:u}=t;let h=!1;u&&(o.left-=t.\$el[0].scrollLeft);const m=[[o.left,o.top],[o.left+t.width,o.top],[o.left,o.top+t.height],[o.left+t.width,o.top+t.height]];for(let e=0;e<m.length;e+=1){const t=m[e];if(t[0]>=0&&t[0]<=i&&t[1]>=0&&t[1]<=l){if(0===t[0]&&0===t[1])continue;h=!0}}const f=!("touchstart"!==t.touchEvents.start||!t.support.passiveListener||!t.params.passiveListeners)&&{passive:!0,capture:!1};h?(c(),s.off("scroll",p,f)):n||(n=!0,s.on("scroll",p,f))}a("beforeInit",(()=>{t.params.lazy.enabled&&t.params.preloadImages&&(t.params.preloadImages=!1)})),a("init",(()=>{t.params.lazy.enabled&&(t.params.lazy.checkInView?p():c())})),a("scroll",(()=>{t.params.freeMode&&t.params.freeMode.enabled&&!t.params.freeMode.sticky&&c()})),a("scrollbarDragMove resize _freeModeNoMomentumRelease",(()=>{t.params.lazy.enabled&&(t.params.lazy.checkInView?p():c())})),a("transitionStart",(()=>{t.params.lazy.enabled&&(t.params.lazy.loadOnTransitionStart||!t.params.lazy.loadOnTransitionStart&&!l)&&(t.params.lazy.checkInView?p():c())})),a("transitionEnd",(()=>{t.params.lazy.enabled&&!t.params.lazy.loadOnTransitionStart&&(t.params.lazy.checkInView?p():c())})),a("slideChange",(()=>{const{lazy:e,cssMode:s,watchSlidesProgress:a,touchReleaseOnEdges:i,resistanceRatio:r}=t.params;e.enabled&&(s||a&&(i||0===r))&&c()})),a("destroy",(()=>{t.\$el&&t.\$el.find(\`.\${t.params.lazy.loadingClass}\`).removeClass(t.params.lazy.loadingClass)})),Object.assign(t.lazy,{load:c,loadInSlide:o})},function(e){let{swiper:t,extendParams:s,on:a}=e;function i(e,t){const s=function(){let e,t,s;return(a,i)=>{for(t=-1,e=a.length;e-t>1;)s=e+t>>1,a[s]<=i?t=s:e=s;return e}}();let a,i;return this.x=e,this.y=t,this.lastIndex=e.length-1,this.interpolate=function(e){return e?(i=s(this.x,e),a=i-1,(e-this.x[a])*(this.y[i]-this.y[a])/(this.x[i]-this.x[a])+this.y[a]):0},this}function r(){t.controller.control&&t.controller.spline&&(t.controller.spline=void 0,delete t.controller.spline)}s({controller:{control:void 0,inverse:!1,by:"slide"}}),t.controller={control:void 0},a("beforeInit",(()=>{t.controller.control=t.params.controller.control})),a("update",(()=>{r()})),a("resize",(()=>{r()})),a("observerUpdate",(()=>{r()})),a("setTranslate",((e,s,a)=>{t.controller.control&&t.controller.setTranslate(s,a)})),a("setTransition",((e,s,a)=>{t.controller.control&&t.controller.setTransition(s,a)})),Object.assign(t.controller,{setTranslate:function(e,s){const a=t.controller.control;let r,n;const l=t.constructor;function o(e){const s=t.rtlTranslate?-t.translate:t.translate;"slide"===t.params.controller.by&&(!function(e){t.controller.spline||(t.controller.spline=t.params.loop?new i(t.slidesGrid,e.slidesGrid):new i(t.snapGrid,e.snapGrid))}(e),n=-t.controller.spline.interpolate(-s)),n&&"container"!==t.params.controller.by||(r=(e.maxTranslate()-e.minTranslate())/(t.maxTranslate()-t.minTranslate()),n=(s-t.minTranslate())*r+e.minTranslate()),t.params.controller.inverse&&(n=e.maxTranslate()-n),e.updateProgress(n),e.setTranslate(n,t),e.updateActiveIndex(),e.updateSlidesClasses()}if(Array.isArray(a))for(let e=0;e<a.length;e+=1)a[e]!==s&&a[e]instanceof l&&o(a[e]);else a instanceof l&&s!==a&&o(a)},setTransition:function(e,s){const a=t.constructor,i=t.controller.control;let r;function n(s){s.setTransition(e,t),0!==e&&(s.transitionStart(),s.params.autoHeight&&p((()=>{s.updateAutoHeight()})),s.\$wrapperEl.transitionEnd((()=>{i&&(s.params.loop&&"slide"===t.params.controller.by&&s.loopFix(),s.transitionEnd())})))}if(Array.isArray(i))for(r=0;r<i.length;r+=1)i[r]!==s&&i[r]instanceof a&&n(i[r]);else i instanceof a&&s!==i&&n(i)}})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({a11y:{enabled:!0,notificationClass:"swiper-notification",prevSlideMessage:"Previous slide",nextSlideMessage:"Next slide",firstSlideMessage:"This is the first slide",lastSlideMessage:"This is the last slide",paginationBulletMessage:"Go to slide ",slideLabelMessage:" / ",containerMessage:null,containerRoleDescriptionMessage:null,itemRoleDescriptionMessage:null,slideRole:"group",id:null}}),t.a11y={clicked:!1};let i=null;function r(e){const t=i;0!==t.length&&(t.html(""),t.html(e))}function n(e){e.attr("tabIndex","0")}function l(e){e.attr("tabIndex","-1")}function o(e,t){e.attr("role",t)}function c(e,t){e.attr("aria-roledescription",t)}function p(e,t){e.attr("aria-label",t)}function u(e){e.attr("aria-disabled",!0)}function h(e){e.attr("aria-disabled",!1)}function m(e){if(13!==e.keyCode&&32!==e.keyCode)return;const s=t.params.a11y,a=d(e.target);t.navigation&&t.navigation.\$nextEl&&a.is(t.navigation.\$nextEl)&&(t.isEnd&&!t.params.loop||t.slideNext(),t.isEnd?r(s.lastSlideMessage):r(s.nextSlideMessage)),t.navigation&&t.navigation.\$prevEl&&a.is(t.navigation.\$prevEl)&&(t.isBeginning&&!t.params.loop||t.slidePrev(),t.isBeginning?r(s.firstSlideMessage):r(s.prevSlideMessage)),t.pagination&&a.is(U(t.params.pagination.bulletClass))&&a[0].click()}function f(){return t.pagination&&t.pagination.bullets&&t.pagination.bullets.length}function g(){return f()&&t.params.pagination.clickable}const v=(e,t,s)=>{n(e),"BUTTON"!==e[0].tagName&&(o(e,"button"),e.on("keydown",m)),p(e,s),function(e,t){e.attr("aria-controls",t)}(e,t)},w=()=>{t.a11y.clicked=!0},b=()=>{t.a11y.clicked=!1},x=e=>{if(t.a11y.clicked)return;const s=e.target.closest(\`.\${t.params.slideClass}\`);if(!s||!t.slides.includes(s))return;const a=t.slides.indexOf(s)===t.activeIndex,i=t.params.watchSlidesProgress&&t.visibleSlides&&t.visibleSlides.includes(s);a||i||(t.isHorizontal()?t.el.scrollLeft=0:t.el.scrollTop=0,t.slideTo(t.slides.indexOf(s),0))},y=()=>{const e=t.params.a11y;e.itemRoleDescriptionMessage&&c(d(t.slides),e.itemRoleDescriptionMessage),e.slideRole&&o(d(t.slides),e.slideRole);const s=t.params.loop?t.slides.filter((e=>!e.classList.contains(t.params.slideDuplicateClass))).length:t.slides.length;e.slideLabelMessage&&t.slides.each(((a,i)=>{const r=d(a),n=t.params.loop?parseInt(r.attr("data-swiper-slide-index"),10):i;p(r,e.slideLabelMessage.replace(/\\{\\{index\\}\\}/,n+1).replace(/\\{\\{slidesLength\\}\\}/,s))}))},E=()=>{const e=t.params.a11y;t.\$el.append(i);const s=t.\$el;e.containerRoleDescriptionMessage&&c(s,e.containerRoleDescriptionMessage),e.containerMessage&&p(s,e.containerMessage);const a=t.\$wrapperEl,r=e.id||a.attr("id")||\`swiper-wrapper-\${n=16,void 0===n&&(n=16),"x".repeat(n).replace(/x/g,(()=>Math.round(16*Math.random()).toString(16)))}\`;var n;const l=t.params.autoplay&&t.params.autoplay.enabled?"off":"polite";var o;let d,u;o=r,a.attr("id",o),function(e,t){e.attr("aria-live",t)}(a,l),y(),t.navigation&&t.navigation.\$nextEl&&(d=t.navigation.\$nextEl),t.navigation&&t.navigation.\$prevEl&&(u=t.navigation.\$prevEl),d&&d.length&&v(d,r,e.nextSlideMessage),u&&u.length&&v(u,r,e.prevSlideMessage),g()&&t.pagination.\$el.on("keydown",U(t.params.pagination.bulletClass),m),t.\$el.on("focus",x,!0),t.\$el.on("pointerdown",w,!0),t.\$el.on("pointerup",b,!0)};a("beforeInit",(()=>{i=d(\`<span class="\${t.params.a11y.notificationClass}" aria-live="assertive" aria-atomic="true"></span>\`)})),a("afterInit",(()=>{t.params.a11y.enabled&&E()})),a("slidesLengthChange snapGridLengthChange slidesGridLengthChange",(()=>{t.params.a11y.enabled&&y()})),a("fromEdge toEdge afterInit lock unlock",(()=>{t.params.a11y.enabled&&function(){if(t.params.loop||t.params.rewind||!t.navigation)return;const{\$nextEl:e,\$prevEl:s}=t.navigation;s&&s.length>0&&(t.isBeginning?(u(s),l(s)):(h(s),n(s))),e&&e.length>0&&(t.isEnd?(u(e),l(e)):(h(e),n(e)))}()})),a("paginationUpdate",(()=>{t.params.a11y.enabled&&function(){const e=t.params.a11y;f()&&t.pagination.bullets.each((s=>{const a=d(s);t.params.pagination.clickable&&(n(a),t.params.pagination.renderBullet||(o(a,"button"),p(a,e.paginationBulletMessage.replace(/\\{\\{index\\}\\}/,a.index()+1)))),a.is(\`.\${t.params.pagination.bulletActiveClass}\`)?a.attr("aria-current","true"):a.removeAttr("aria-current")}))}()})),a("destroy",(()=>{t.params.a11y.enabled&&function(){let e,s;i&&i.length>0&&i.remove(),t.navigation&&t.navigation.\$nextEl&&(e=t.navigation.\$nextEl),t.navigation&&t.navigation.\$prevEl&&(s=t.navigation.\$prevEl),e&&e.off("keydown",m),s&&s.off("keydown",m),g()&&t.pagination.\$el.off("keydown",U(t.params.pagination.bulletClass),m),t.\$el.off("focus",x,!0),t.\$el.off("pointerdown",w,!0),t.\$el.off("pointerup",b,!0)}()}))},function(e){let{swiper:t,extendParams:s,on:a}=e;s({history:{enabled:!1,root:"",replaceState:!1,key:"slides",keepQuery:!1}});let i=!1,n={};const l=e=>e.toString().replace(/\\s+/g,"-").replace(/[^\\w-]+/g,"").replace(/--+/g,"-").replace(/^-+/,"").replace(/-+\$/,""),o=e=>{const t=r();let s;s=e?new URL(e):t.location;const a=s.pathname.slice(1).split("/").filter((e=>""!==e)),i=a.length;return{key:a[i-2],value:a[i-1]}},d=(e,s)=>{const a=r();if(!i||!t.params.history.enabled)return;let n;n=t.params.url?new URL(t.params.url):a.location;const o=t.slides.eq(s);let d=l(o.attr("data-history"));if(t.params.history.root.length>0){let s=t.params.history.root;"/"===s[s.length-1]&&(s=s.slice(0,s.length-1)),d=\`\${s}/\${e}/\${d}\`}else n.pathname.includes(e)||(d=\`\${e}/\${d}\`);t.params.history.keepQuery&&(d+=n.search);const c=a.history.state;c&&c.value===d||(t.params.history.replaceState?a.history.replaceState({value:d},null,d):a.history.pushState({value:d},null,d))},c=(e,s,a)=>{if(s)for(let i=0,r=t.slides.length;i<r;i+=1){const r=t.slides.eq(i);if(l(r.attr("data-history"))===s&&!r.hasClass(t.params.slideDuplicateClass)){const s=r.index();t.slideTo(s,e,a)}}else t.slideTo(0,e,a)},p=()=>{n=o(t.params.url),c(t.params.speed,n.value,!1)};a("init",(()=>{t.params.history.enabled&&(()=>{const e=r();if(t.params.history){if(!e.history||!e.history.pushState)return t.params.history.enabled=!1,void(t.params.hashNavigation.enabled=!0);i=!0,n=o(t.params.url),(n.key||n.value)&&(c(0,n.value,t.params.runCallbacksOnInit),t.params.history.replaceState||e.addEventListener("popstate",p))}})()})),a("destroy",(()=>{t.params.history.enabled&&(()=>{const e=r();t.params.history.replaceState||e.removeEventListener("popstate",p)})()})),a("transitionEnd _freeModeNoMomentumRelease",(()=>{i&&d(t.params.history.key,t.activeIndex)})),a("slideChange",(()=>{i&&t.params.cssMode&&d(t.params.history.key,t.activeIndex)}))},function(e){let{swiper:t,extendParams:s,emit:i,on:n}=e,l=!1;const o=a(),c=r();s({hashNavigation:{enabled:!1,replaceState:!1,watchState:!1}});const p=()=>{i("hashChange");const e=o.location.hash.replace("#","");if(e!==t.slides.eq(t.activeIndex).attr("data-hash")){const s=t.\$wrapperEl.children(\`.\${t.params.slideClass}[data-hash="\${e}"]\`).index();if(void 0===s)return;t.slideTo(s)}},u=()=>{if(l&&t.params.hashNavigation.enabled)if(t.params.hashNavigation.replaceState&&c.history&&c.history.replaceState)c.history.replaceState(null,null,\`#\${t.slides.eq(t.activeIndex).attr("data-hash")}\`||""),i("hashSet");else{const e=t.slides.eq(t.activeIndex),s=e.attr("data-hash")||e.attr("data-history");o.location.hash=s||"",i("hashSet")}};n("init",(()=>{t.params.hashNavigation.enabled&&(()=>{if(!t.params.hashNavigation.enabled||t.params.history&&t.params.history.enabled)return;l=!0;const e=o.location.hash.replace("#","");if(e){const s=0;for(let a=0,i=t.slides.length;a<i;a+=1){const i=t.slides.eq(a);if((i.attr("data-hash")||i.attr("data-history"))===e&&!i.hasClass(t.params.slideDuplicateClass)){const e=i.index();t.slideTo(e,s,t.params.runCallbacksOnInit,!0)}}}t.params.hashNavigation.watchState&&d(c).on("hashchange",p)})()})),n("destroy",(()=>{t.params.hashNavigation.enabled&&t.params.hashNavigation.watchState&&d(c).off("hashchange",p)})),n("transitionEnd _freeModeNoMomentumRelease",(()=>{l&&u()})),n("slideChange",(()=>{l&&t.params.cssMode&&u()}))},function(e){let t,{swiper:s,extendParams:i,on:r,emit:n}=e;function l(){if(!s.size)return s.autoplay.running=!1,void(s.autoplay.paused=!1);const e=s.slides.eq(s.activeIndex);let a=s.params.autoplay.delay;e.attr("data-swiper-autoplay")&&(a=e.attr("data-swiper-autoplay")||s.params.autoplay.delay),clearTimeout(t),t=p((()=>{let e;s.params.autoplay.reverseDirection?s.params.loop?(s.loopFix(),e=s.slidePrev(s.params.speed,!0,!0),n("autoplay")):s.isBeginning?s.params.autoplay.stopOnLastSlide?d():(e=s.slideTo(s.slides.length-1,s.params.speed,!0,!0),n("autoplay")):(e=s.slidePrev(s.params.speed,!0,!0),n("autoplay")):s.params.loop?(s.loopFix(),e=s.slideNext(s.params.speed,!0,!0),n("autoplay")):s.isEnd?s.params.autoplay.stopOnLastSlide?d():(e=s.slideTo(0,s.params.speed,!0,!0),n("autoplay")):(e=s.slideNext(s.params.speed,!0,!0),n("autoplay")),(s.params.cssMode&&s.autoplay.running||!1===e)&&l()}),a)}function o(){return void 0===t&&(!s.autoplay.running&&(s.autoplay.running=!0,n("autoplayStart"),l(),!0))}function d(){return!!s.autoplay.running&&(void 0!==t&&(t&&(clearTimeout(t),t=void 0),s.autoplay.running=!1,n("autoplayStop"),!0))}function c(e){s.autoplay.running&&(s.autoplay.paused||(t&&clearTimeout(t),s.autoplay.paused=!0,0!==e&&s.params.autoplay.waitForTransition?["transitionend","webkitTransitionEnd"].forEach((e=>{s.\$wrapperEl[0].addEventListener(e,h)})):(s.autoplay.paused=!1,l())))}function u(){const e=a();"hidden"===e.visibilityState&&s.autoplay.running&&c(),"visible"===e.visibilityState&&s.autoplay.paused&&(l(),s.autoplay.paused=!1)}function h(e){s&&!s.destroyed&&s.\$wrapperEl&&e.target===s.\$wrapperEl[0]&&(["transitionend","webkitTransitionEnd"].forEach((e=>{s.\$wrapperEl[0].removeEventListener(e,h)})),s.autoplay.paused=!1,s.autoplay.running?l():d())}function m(){s.params.autoplay.disableOnInteraction?d():(n("autoplayPause"),c()),["transitionend","webkitTransitionEnd"].forEach((e=>{s.\$wrapperEl[0].removeEventListener(e,h)}))}function f(){s.params.autoplay.disableOnInteraction||(s.autoplay.paused=!1,n("autoplayResume"),l())}s.autoplay={running:!1,paused:!1},i({autoplay:{enabled:!1,delay:3e3,waitForTransition:!0,disableOnInteraction:!0,stopOnLastSlide:!1,reverseDirection:!1,pauseOnMouseEnter:!1}}),r("init",(()=>{if(s.params.autoplay.enabled){o();a().addEventListener("visibilitychange",u),s.params.autoplay.pauseOnMouseEnter&&(s.\$el.on("mouseenter",m),s.\$el.on("mouseleave",f))}})),r("beforeTransitionStart",((e,t,a)=>{s.autoplay.running&&(a||!s.params.autoplay.disableOnInteraction?s.autoplay.pause(t):d())})),r("sliderFirstMove",(()=>{s.autoplay.running&&(s.params.autoplay.disableOnInteraction?d():c())})),r("touchEnd",(()=>{s.params.cssMode&&s.autoplay.paused&&!s.params.autoplay.disableOnInteraction&&l()})),r("destroy",(()=>{s.\$el.off("mouseenter",m),s.\$el.off("mouseleave",f),s.autoplay.running&&d();a().removeEventListener("visibilitychange",u)})),Object.assign(s.autoplay,{pause:c,run:l,start:o,stop:d})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({thumbs:{swiper:null,multipleActiveThumbs:!0,autoScrollOffset:0,slideThumbActiveClass:"swiper-slide-thumb-active",thumbsContainerClass:"swiper-thumbs"}});let i=!1,r=!1;function n(){const e=t.thumbs.swiper;if(!e||e.destroyed)return;const s=e.clickedIndex,a=e.clickedSlide;if(a&&d(a).hasClass(t.params.thumbs.slideThumbActiveClass))return;if(null==s)return;let i;if(i=e.params.loop?parseInt(d(e.clickedSlide).attr("data-swiper-slide-index"),10):s,t.params.loop){let e=t.activeIndex;t.slides.eq(e).hasClass(t.params.slideDuplicateClass)&&(t.loopFix(),t._clientLeft=t.\$wrapperEl[0].clientLeft,e=t.activeIndex);const s=t.slides.eq(e).prevAll(\`[data-swiper-slide-index="\${i}"]\`).eq(0).index(),a=t.slides.eq(e).nextAll(\`[data-swiper-slide-index="\${i}"]\`).eq(0).index();i=void 0===s?a:void 0===a?s:a-e<e-s?a:s}t.slideTo(i)}function l(){const{thumbs:e}=t.params;if(i)return!1;i=!0;const s=t.constructor;if(e.swiper instanceof s)t.thumbs.swiper=e.swiper,Object.assign(t.thumbs.swiper.originalParams,{watchSlidesProgress:!0,slideToClickedSlide:!1}),Object.assign(t.thumbs.swiper.params,{watchSlidesProgress:!0,slideToClickedSlide:!1});else if(m(e.swiper)){const a=Object.assign({},e.swiper);Object.assign(a,{watchSlidesProgress:!0,slideToClickedSlide:!1}),t.thumbs.swiper=new s(a),r=!0}return t.thumbs.swiper.\$el.addClass(t.params.thumbs.thumbsContainerClass),t.thumbs.swiper.on("tap",n),!0}function o(e){const s=t.thumbs.swiper;if(!s||s.destroyed)return;const a="auto"===s.params.slidesPerView?s.slidesPerViewDynamic():s.params.slidesPerView;let i=1;const r=t.params.thumbs.slideThumbActiveClass;if(t.params.slidesPerView>1&&!t.params.centeredSlides&&(i=t.params.slidesPerView),t.params.thumbs.multipleActiveThumbs||(i=1),i=Math.floor(i),s.slides.removeClass(r),s.params.loop||s.params.virtual&&s.params.virtual.enabled)for(let e=0;e<i;e+=1)s.\$wrapperEl.children(\`[data-swiper-slide-index="\${t.realIndex+e}"]\`).addClass(r);else for(let e=0;e<i;e+=1)s.slides.eq(t.realIndex+e).addClass(r);const n=t.params.thumbs.autoScrollOffset,l=n&&!s.params.loop;if(t.realIndex!==s.realIndex||l){let i,r,o=s.activeIndex;if(s.params.loop){s.slides.eq(o).hasClass(s.params.slideDuplicateClass)&&(s.loopFix(),s._clientLeft=s.\$wrapperEl[0].clientLeft,o=s.activeIndex);const e=s.slides.eq(o).prevAll(\`[data-swiper-slide-index="\${t.realIndex}"]\`).eq(0).index(),a=s.slides.eq(o).nextAll(\`[data-swiper-slide-index="\${t.realIndex}"]\`).eq(0).index();i=void 0===e?a:void 0===a?e:a-o==o-e?s.params.slidesPerGroup>1?a:o:a-o<o-e?a:e,r=t.activeIndex>t.previousIndex?"next":"prev"}else i=t.realIndex,r=i>t.previousIndex?"next":"prev";l&&(i+="next"===r?n:-1*n),s.visibleSlidesIndexes&&s.visibleSlidesIndexes.indexOf(i)<0&&(s.params.centeredSlides?i=i>o?i-Math.floor(a/2)+1:i+Math.floor(a/2)-1:i>o&&s.params.slidesPerGroup,s.slideTo(i,e?0:void 0))}}t.thumbs={swiper:null},a("beforeInit",(()=>{const{thumbs:e}=t.params;e&&e.swiper&&(l(),o(!0))})),a("slideChange update resize observerUpdate",(()=>{o()})),a("setTransition",((e,s)=>{const a=t.thumbs.swiper;a&&!a.destroyed&&a.setTransition(s)})),a("beforeDestroy",(()=>{const e=t.thumbs.swiper;e&&!e.destroyed&&r&&e.destroy()})),Object.assign(t.thumbs,{init:l,update:o})},function(e){let{swiper:t,extendParams:s,emit:a,once:i}=e;s({freeMode:{enabled:!1,momentum:!0,momentumRatio:1,momentumBounce:!0,momentumBounceRatio:1,momentumVelocityRatio:1,sticky:!1,minimumVelocity:.02}}),Object.assign(t,{freeMode:{onTouchStart:function(){const e=t.getTranslate();t.setTranslate(e),t.setTransition(0),t.touchEventsData.velocities.length=0,t.freeMode.onTouchEnd({currentPos:t.rtl?t.translate:-t.translate})},onTouchMove:function(){const{touchEventsData:e,touches:s}=t;0===e.velocities.length&&e.velocities.push({position:s[t.isHorizontal()?"startX":"startY"],time:e.touchStartTime}),e.velocities.push({position:s[t.isHorizontal()?"currentX":"currentY"],time:u()})},onTouchEnd:function(e){let{currentPos:s}=e;const{params:r,\$wrapperEl:n,rtlTranslate:l,snapGrid:o,touchEventsData:d}=t,c=u()-d.touchStartTime;if(s<-t.minTranslate())t.slideTo(t.activeIndex);else if(s>-t.maxTranslate())t.slides.length<o.length?t.slideTo(o.length-1):t.slideTo(t.slides.length-1);else{if(r.freeMode.momentum){if(d.velocities.length>1){const e=d.velocities.pop(),s=d.velocities.pop(),a=e.position-s.position,i=e.time-s.time;t.velocity=a/i,t.velocity/=2,Math.abs(t.velocity)<r.freeMode.minimumVelocity&&(t.velocity=0),(i>150||u()-e.time>300)&&(t.velocity=0)}else t.velocity=0;t.velocity*=r.freeMode.momentumVelocityRatio,d.velocities.length=0;let e=1e3*r.freeMode.momentumRatio;const s=t.velocity*e;let c=t.translate+s;l&&(c=-c);let p,h=!1;const m=20*Math.abs(t.velocity)*r.freeMode.momentumBounceRatio;let f;if(c<t.maxTranslate())r.freeMode.momentumBounce?(c+t.maxTranslate()<-m&&(c=t.maxTranslate()-m),p=t.maxTranslate(),h=!0,d.allowMomentumBounce=!0):c=t.maxTranslate(),r.loop&&r.centeredSlides&&(f=!0);else if(c>t.minTranslate())r.freeMode.momentumBounce?(c-t.minTranslate()>m&&(c=t.minTranslate()+m),p=t.minTranslate(),h=!0,d.allowMomentumBounce=!0):c=t.minTranslate(),r.loop&&r.centeredSlides&&(f=!0);else if(r.freeMode.sticky){let e;for(let t=0;t<o.length;t+=1)if(o[t]>-c){e=t;break}c=Math.abs(o[e]-c)<Math.abs(o[e-1]-c)||"next"===t.swipeDirection?o[e]:o[e-1],c=-c}if(f&&i("transitionEnd",(()=>{t.loopFix()})),0!==t.velocity){if(e=l?Math.abs((-c-t.translate)/t.velocity):Math.abs((c-t.translate)/t.velocity),r.freeMode.sticky){const s=Math.abs((l?-c:c)-t.translate),a=t.slidesSizesGrid[t.activeIndex];e=s<a?r.speed:s<2*a?1.5*r.speed:2.5*r.speed}}else if(r.freeMode.sticky)return void t.slideToClosest();r.freeMode.momentumBounce&&h?(t.updateProgress(p),t.setTransition(e),t.setTranslate(c),t.transitionStart(!0,t.swipeDirection),t.animating=!0,n.transitionEnd((()=>{t&&!t.destroyed&&d.allowMomentumBounce&&(a("momentumBounce"),t.setTransition(r.speed),setTimeout((()=>{t.setTranslate(p),n.transitionEnd((()=>{t&&!t.destroyed&&t.transitionEnd()}))}),0))}))):t.velocity?(a("_freeModeNoMomentumRelease"),t.updateProgress(c),t.setTransition(e),t.setTranslate(c),t.transitionStart(!0,t.swipeDirection),t.animating||(t.animating=!0,n.transitionEnd((()=>{t&&!t.destroyed&&t.transitionEnd()})))):t.updateProgress(c),t.updateActiveIndex(),t.updateSlidesClasses()}else{if(r.freeMode.sticky)return void t.slideToClosest();r.freeMode&&a("_freeModeNoMomentumRelease")}(!r.freeMode.momentum||c>=r.longSwipesMs)&&(t.updateProgress(),t.updateActiveIndex(),t.updateSlidesClasses())}}}})},function(e){let t,s,a,{swiper:i,extendParams:r}=e;r({grid:{rows:1,fill:"column"}}),i.grid={initSlides:e=>{const{slidesPerView:r}=i.params,{rows:n,fill:l}=i.params.grid;s=t/n,a=Math.floor(e/n),t=Math.floor(e/n)===e/n?e:Math.ceil(e/n)*n,"auto"!==r&&"row"===l&&(t=Math.max(t,r*n))},updateSlide:(e,r,n,l)=>{const{slidesPerGroup:o,spaceBetween:d}=i.params,{rows:c,fill:p}=i.params.grid;let u,h,m;if("row"===p&&o>1){const s=Math.floor(e/(o*c)),a=e-c*o*s,i=0===s?o:Math.min(Math.ceil((n-s*c*o)/c),o);m=Math.floor(a/i),h=a-m*i+s*o,u=h+m*t/c,r.css({"-webkit-order":u,order:u})}else"column"===p?(h=Math.floor(e/c),m=e-h*c,(h>a||h===a&&m===c-1)&&(m+=1,m>=c&&(m=0,h+=1))):(m=Math.floor(e/s),h=e-m*s);r.css(l("margin-top"),0!==m?d&&\`\${d}px\`:"")},updateWrapperSize:(e,s,a)=>{const{spaceBetween:r,centeredSlides:n,roundLengths:l}=i.params,{rows:o}=i.params.grid;if(i.virtualSize=(e+r)*t,i.virtualSize=Math.ceil(i.virtualSize/o)-r,i.\$wrapperEl.css({[a("width")]:\`\${i.virtualSize+r}px\`}),n){s.splice(0,s.length);const e=[];for(let t=0;t<s.length;t+=1){let a=s[t];l&&(a=Math.floor(a)),s[t]<i.virtualSize+s[0]&&e.push(a)}s.push(...e)}}}},function(e){let{swiper:t}=e;Object.assign(t,{appendSlide:K.bind(t),prependSlide:Z.bind(t),addSlide:Q.bind(t),removeSlide:J.bind(t),removeAllSlides:ee.bind(t)})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({fadeEffect:{crossFade:!1,transformEl:null}}),te({effect:"fade",swiper:t,on:a,setTranslate:()=>{const{slides:e}=t,s=t.params.fadeEffect;for(let a=0;a<e.length;a+=1){const e=t.slides.eq(a);let i=-e[0].swiperSlideOffset;t.params.virtualTranslate||(i-=t.translate);let r=0;t.isHorizontal()||(r=i,i=0);const n=t.params.fadeEffect.crossFade?Math.max(1-Math.abs(e[0].progress),0):1+Math.min(Math.max(e[0].progress,-1),0);se(s,e).css({opacity:n}).transform(\`translate3d(\${i}px, \${r}px, 0px)\`)}},setTransition:e=>{const{transformEl:s}=t.params.fadeEffect;(s?t.slides.find(s):t.slides).transition(e),ae({swiper:t,duration:e,transformEl:s,allSlides:!0})},overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({cubeEffect:{slideShadows:!0,shadow:!0,shadowOffset:20,shadowScale:.94}});const i=(e,t,s)=>{let a=s?e.find(".swiper-slide-shadow-left"):e.find(".swiper-slide-shadow-top"),i=s?e.find(".swiper-slide-shadow-right"):e.find(".swiper-slide-shadow-bottom");0===a.length&&(a=d(\`<div class="swiper-slide-shadow-\${s?"left":"top"}"></div>\`),e.append(a)),0===i.length&&(i=d(\`<div class="swiper-slide-shadow-\${s?"right":"bottom"}"></div>\`),e.append(i)),a.length&&(a[0].style.opacity=Math.max(-t,0)),i.length&&(i[0].style.opacity=Math.max(t,0))};te({effect:"cube",swiper:t,on:a,setTranslate:()=>{const{\$el:e,\$wrapperEl:s,slides:a,width:r,height:n,rtlTranslate:l,size:o,browser:c}=t,p=t.params.cubeEffect,u=t.isHorizontal(),h=t.virtual&&t.params.virtual.enabled;let m,f=0;p.shadow&&(u?(m=s.find(".swiper-cube-shadow"),0===m.length&&(m=d('<div class="swiper-cube-shadow"></div>'),s.append(m)),m.css({height:\`\${r}px\`})):(m=e.find(".swiper-cube-shadow"),0===m.length&&(m=d('<div class="swiper-cube-shadow"></div>'),e.append(m))));for(let e=0;e<a.length;e+=1){const t=a.eq(e);let s=e;h&&(s=parseInt(t.attr("data-swiper-slide-index"),10));let r=90*s,n=Math.floor(r/360);l&&(r=-r,n=Math.floor(-r/360));const d=Math.max(Math.min(t[0].progress,1),-1);let c=0,m=0,g=0;s%4==0?(c=4*-n*o,g=0):(s-1)%4==0?(c=0,g=4*-n*o):(s-2)%4==0?(c=o+4*n*o,g=o):(s-3)%4==0&&(c=-o,g=3*o+4*o*n),l&&(c=-c),u||(m=c,c=0);const v=\`rotateX(\${u?0:-r}deg) rotateY(\${u?r:0}deg) translate3d(\${c}px, \${m}px, \${g}px)\`;d<=1&&d>-1&&(f=90*s+90*d,l&&(f=90*-s-90*d)),t.transform(v),p.slideShadows&&i(t,d,u)}if(s.css({"-webkit-transform-origin":\`50% 50% -\${o/2}px\`,"transform-origin":\`50% 50% -\${o/2}px\`}),p.shadow)if(u)m.transform(\`translate3d(0px, \${r/2+p.shadowOffset}px, \${-r/2}px) rotateX(90deg) rotateZ(0deg) scale(\${p.shadowScale})\`);else{const e=Math.abs(f)-90*Math.floor(Math.abs(f)/90),t=1.5-(Math.sin(2*e*Math.PI/360)/2+Math.cos(2*e*Math.PI/360)/2),s=p.shadowScale,a=p.shadowScale/t,i=p.shadowOffset;m.transform(\`scale3d(\${s}, 1, \${a}) translate3d(0px, \${n/2+i}px, \${-n/2/a}px) rotateX(-90deg)\`)}const g=c.isSafari||c.isWebView?-o/2:0;s.transform(\`translate3d(0px,0,\${g}px) rotateX(\${t.isHorizontal()?0:f}deg) rotateY(\${t.isHorizontal()?-f:0}deg)\`),s[0].style.setProperty("--swiper-cube-translate-z",\`\${g}px\`)},setTransition:e=>{const{\$el:s,slides:a}=t;a.transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e),t.params.cubeEffect.shadow&&!t.isHorizontal()&&s.find(".swiper-cube-shadow").transition(e)},recreateShadows:()=>{const e=t.isHorizontal();t.slides.each((t=>{const s=Math.max(Math.min(t.progress,1),-1);i(d(t),s,e)}))},getEffectParams:()=>t.params.cubeEffect,perspective:()=>!0,overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,resistanceRatio:0,spaceBetween:0,centeredSlides:!1,virtualTranslate:!0})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({flipEffect:{slideShadows:!0,limitRotation:!0,transformEl:null}});const i=(e,s,a)=>{let i=t.isHorizontal()?e.find(".swiper-slide-shadow-left"):e.find(".swiper-slide-shadow-top"),r=t.isHorizontal()?e.find(".swiper-slide-shadow-right"):e.find(".swiper-slide-shadow-bottom");0===i.length&&(i=ie(a,e,t.isHorizontal()?"left":"top")),0===r.length&&(r=ie(a,e,t.isHorizontal()?"right":"bottom")),i.length&&(i[0].style.opacity=Math.max(-s,0)),r.length&&(r[0].style.opacity=Math.max(s,0))};te({effect:"flip",swiper:t,on:a,setTranslate:()=>{const{slides:e,rtlTranslate:s}=t,a=t.params.flipEffect;for(let r=0;r<e.length;r+=1){const n=e.eq(r);let l=n[0].progress;t.params.flipEffect.limitRotation&&(l=Math.max(Math.min(n[0].progress,1),-1));const o=n[0].swiperSlideOffset;let d=-180*l,c=0,p=t.params.cssMode?-o-t.translate:-o,u=0;t.isHorizontal()?s&&(d=-d):(u=p,p=0,c=-d,d=0),n[0].style.zIndex=-Math.abs(Math.round(l))+e.length,a.slideShadows&&i(n,l,a);const h=\`translate3d(\${p}px, \${u}px, 0px) rotateX(\${c}deg) rotateY(\${d}deg)\`;se(a,n).transform(h)}},setTransition:e=>{const{transformEl:s}=t.params.flipEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e),ae({swiper:t,duration:e,transformEl:s})},recreateShadows:()=>{const e=t.params.flipEffect;t.slides.each((s=>{const a=d(s);let r=a[0].progress;t.params.flipEffect.limitRotation&&(r=Math.max(Math.min(s.progress,1),-1)),i(a,r,e)}))},getEffectParams:()=>t.params.flipEffect,perspective:()=>!0,overwriteParams:()=>({slidesPerView:1,slidesPerGroup:1,watchSlidesProgress:!0,spaceBetween:0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({coverflowEffect:{rotate:50,stretch:0,depth:100,scale:1,modifier:1,slideShadows:!0,transformEl:null}}),te({effect:"coverflow",swiper:t,on:a,setTranslate:()=>{const{width:e,height:s,slides:a,slidesSizesGrid:i}=t,r=t.params.coverflowEffect,n=t.isHorizontal(),l=t.translate,o=n?e/2-l:s/2-l,d=n?r.rotate:-r.rotate,c=r.depth;for(let e=0,t=a.length;e<t;e+=1){const t=a.eq(e),s=i[e],l=(o-t[0].swiperSlideOffset-s/2)/s,p="function"==typeof r.modifier?r.modifier(l):l*r.modifier;let u=n?d*p:0,h=n?0:d*p,m=-c*Math.abs(p),f=r.stretch;"string"==typeof f&&-1!==f.indexOf("%")&&(f=parseFloat(r.stretch)/100*s);let g=n?0:f*p,v=n?f*p:0,w=1-(1-r.scale)*Math.abs(p);Math.abs(v)<.001&&(v=0),Math.abs(g)<.001&&(g=0),Math.abs(m)<.001&&(m=0),Math.abs(u)<.001&&(u=0),Math.abs(h)<.001&&(h=0),Math.abs(w)<.001&&(w=0);const b=\`translate3d(\${v}px,\${g}px,\${m}px)  rotateX(\${h}deg) rotateY(\${u}deg) scale(\${w})\`;if(se(r,t).transform(b),t[0].style.zIndex=1-Math.abs(Math.round(p)),r.slideShadows){let e=n?t.find(".swiper-slide-shadow-left"):t.find(".swiper-slide-shadow-top"),s=n?t.find(".swiper-slide-shadow-right"):t.find(".swiper-slide-shadow-bottom");0===e.length&&(e=ie(r,t,n?"left":"top")),0===s.length&&(s=ie(r,t,n?"right":"bottom")),e.length&&(e[0].style.opacity=p>0?p:0),s.length&&(s[0].style.opacity=-p>0?-p:0)}}},setTransition:e=>{const{transformEl:s}=t.params.coverflowEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").transition(e)},perspective:()=>!0,overwriteParams:()=>({watchSlidesProgress:!0})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({creativeEffect:{transformEl:null,limitProgress:1,shadowPerProgress:!1,progressMultiplier:1,perspective:!0,prev:{translate:[0,0,0],rotate:[0,0,0],opacity:1,scale:1},next:{translate:[0,0,0],rotate:[0,0,0],opacity:1,scale:1}}});const i=e=>"string"==typeof e?e:\`\${e}px\`;te({effect:"creative",swiper:t,on:a,setTranslate:()=>{const{slides:e,\$wrapperEl:s,slidesSizesGrid:a}=t,r=t.params.creativeEffect,{progressMultiplier:n}=r,l=t.params.centeredSlides;if(l){const e=a[0]/2-t.params.slidesOffsetBefore||0;s.transform(\`translateX(calc(50% - \${e}px))\`)}for(let s=0;s<e.length;s+=1){const a=e.eq(s),o=a[0].progress,d=Math.min(Math.max(a[0].progress,-r.limitProgress),r.limitProgress);let c=d;l||(c=Math.min(Math.max(a[0].originalProgress,-r.limitProgress),r.limitProgress));const p=a[0].swiperSlideOffset,u=[t.params.cssMode?-p-t.translate:-p,0,0],h=[0,0,0];let m=!1;t.isHorizontal()||(u[1]=u[0],u[0]=0);let f={translate:[0,0,0],rotate:[0,0,0],scale:1,opacity:1};d<0?(f=r.next,m=!0):d>0&&(f=r.prev,m=!0),u.forEach(((e,t)=>{u[t]=\`calc(\${e}px + (\${i(f.translate[t])} * \${Math.abs(d*n)}))\`})),h.forEach(((e,t)=>{h[t]=f.rotate[t]*Math.abs(d*n)})),a[0].style.zIndex=-Math.abs(Math.round(o))+e.length;const g=u.join(", "),v=\`rotateX(\${h[0]}deg) rotateY(\${h[1]}deg) rotateZ(\${h[2]}deg)\`,w=c<0?\`scale(\${1+(1-f.scale)*c*n})\`:\`scale(\${1-(1-f.scale)*c*n})\`,b=c<0?1+(1-f.opacity)*c*n:1-(1-f.opacity)*c*n,x=\`translate3d(\${g}) \${v} \${w}\`;if(m&&f.shadow||!m){let e=a.children(".swiper-slide-shadow");if(0===e.length&&f.shadow&&(e=ie(r,a)),e.length){const t=r.shadowPerProgress?d*(1/r.limitProgress):d;e[0].style.opacity=Math.min(Math.max(Math.abs(t),0),1)}}const y=se(r,a);y.transform(x).css({opacity:b}),f.origin&&y.css("transform-origin",f.origin)}},setTransition:e=>{const{transformEl:s}=t.params.creativeEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow").transition(e),ae({swiper:t,duration:e,transformEl:s,allSlides:!0})},perspective:()=>t.params.creativeEffect.perspective,overwriteParams:()=>({watchSlidesProgress:!0,virtualTranslate:!t.params.cssMode})})},function(e){let{swiper:t,extendParams:s,on:a}=e;s({cardsEffect:{slideShadows:!0,transformEl:null,rotate:!0,perSlideRotate:2,perSlideOffset:8}}),te({effect:"cards",swiper:t,on:a,setTranslate:()=>{const{slides:e,activeIndex:s}=t,a=t.params.cardsEffect,{startTranslate:i,isTouched:r}=t.touchEventsData,n=t.translate;for(let l=0;l<e.length;l+=1){const o=e.eq(l),d=o[0].progress,c=Math.min(Math.max(d,-4),4);let p=o[0].swiperSlideOffset;t.params.centeredSlides&&!t.params.cssMode&&t.\$wrapperEl.transform(\`translateX(\${t.minTranslate()}px)\`),t.params.centeredSlides&&t.params.cssMode&&(p-=e[0].swiperSlideOffset);let u=t.params.cssMode?-p-t.translate:-p,h=0;const m=-100*Math.abs(c);let f=1,g=-a.perSlideRotate*c,v=a.perSlideOffset-.75*Math.abs(c);const w=t.virtual&&t.params.virtual.enabled?t.virtual.from+l:l,b=(w===s||w===s-1)&&c>0&&c<1&&(r||t.params.cssMode)&&n<i,x=(w===s||w===s+1)&&c<0&&c>-1&&(r||t.params.cssMode)&&n>i;if(b||x){const e=(1-Math.abs((Math.abs(c)-.5)/.5))**.5;g+=-28*c*e,f+=-.5*e,v+=96*e,h=-25*e*Math.abs(c)+"%"}if(u=c<0?\`calc(\${u}px + (\${v*Math.abs(c)}%))\`:c>0?\`calc(\${u}px + (-\${v*Math.abs(c)}%))\`:\`\${u}px\`,!t.isHorizontal()){const e=h;h=u,u=e}const y=c<0?""+(1+(1-f)*c):""+(1-(1-f)*c),E=\`\\n        translate3d(\${u}, \${h}, \${m}px)\\n        rotateZ(\${a.rotate?g:0}deg)\\n        scale(\${y})\\n      \`;if(a.slideShadows){let e=o.find(".swiper-slide-shadow");0===e.length&&(e=ie(a,o)),e.length&&(e[0].style.opacity=Math.min(Math.max((Math.abs(c)-.5)/.5,0),1))}o[0].style.zIndex=-Math.abs(Math.round(d))+e.length;se(a,o).transform(E)}},setTransition:e=>{const{transformEl:s}=t.params.cardsEffect;(s?t.slides.find(s):t.slides).transition(e).find(".swiper-slide-shadow").transition(e),ae({swiper:t,duration:e,transformEl:s})},perspective:()=>!0,overwriteParams:()=>({watchSlidesProgress:!0,virtualTranslate:!t.params.cssMode})})}];return V.use(re),V}));
//# sourceMappingURL=swiper-bundle.min.js.map
</script><script>
        	var swiper = new Swiper(".CFP_outer.crd_widget2 .swiper-container", {
              slidesPerView: "auto",
              spaceBetween: 0,
             observer: true,
      observeParents: true,
            navigation: {
              nextEl: '.CFP_outer.crd_widget2 .swiper-button-next',
              prevEl: '.CFP_outer.crd_widget2 .swiper-button-prev',
            },
           });

      var swiper = new Swiper(".CFP_outer.crd_widget1 .swiper-container", {
              slidesPerView: "auto",
              spaceBetween: 0,
             observer: true,
      observeParents: true,
            navigation: {
              nextEl: '.CFP_outer.crd_widget1 .swiper-button-next',
              prevEl: '.CFP_outer.crd_widget1 .swiper-button-prev',
            },
           });
     var swiper = new Swiper(".sdp_foundation_outer .swiper-container", {
        slidesPerView: "auto",
        spaceBetween: 0,
       observer: true,
      observeParents: true,
      navigation: {
        nextEl: '.sdp_foundation_outer .swiper-button-next',
        prevEl: '.sdp_foundation_outer .swiper-button-prev',
      },
     });
           
    </script><script>
        \$(document).on('click','.STF_head', function(){
        \$(this).next().toggle();
      });

        \$(document).on('click', '.CRT_codes_count', function(){
      \$(this).toggleClass('arowicn');
      });

       //cart coupons code
        \$(document).on('click', '.sdp_couponBoxHead button', function(){
            \$('.sdp_couponBoxContent').toggleClass('sdp_cartCouponlistActive');
        })
       // \$(".copycoupns").click(function () {
      \$(document).on('click', '.copycoupns', function(){
              var elementcou = \$(this).attr("data");
              copyToClipboards(\$('.' + elementcou));
              \$(this).find('.cpycod').text('Copied');
              setTimeout(function () {
                \$('.cpycod').text('Copy');
              }, 2000);
        });

      function copyToClipboards(elementcou) {
          var \$tempcop = \$("<input>");
          \$("body").append(\$tempcop);
          \$tempcop.val(\$(elementcou).text()).select();

          document.execCommand("copy");
         \$tempcop.remove();
      }
    </script><style>
#pbb_popupmodal {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
z-index:99999999; 
  display:none;
}
  div#pbb_popupmodal.pbb_overlaypop {
    /*transform: translateY(0);*/
  
    display:block;
}
.pbb_overlaypop:target {
  visibility: visible;
  opacity: 1;
}
.pbb_outeroverlayactive {
        position: absolute;
    background: #0000008a;
    top: 0;
    width: 100%;
    height: 100%;
    display: block !important;
    left: 0;
    transition: opacity 500ms;
}
.pbb_popup {
    margin-top: 10%;
    padding: 24px;
    background: #fff;
    border-radius: 5px;
    width: 600px;
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    top: 35%;

}
.pop-flex-meowsi  .prodimg {
    font-size: 0;
}
.pbb_poptophead h2 {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
}
  .pop-flex-meowsi .swiper-wrapper {
    gap: 0;
    align-items: flex-start;
    transition-property: transform,height;
       justify-content: center;

}
 /* .pop-flex-meowsi .swiper-slide {
    flex-grow: 1;
}*/
.pbb_poptophead {
    text-align: center;
}
#pbb_popupmodal .pbb_popup h3 {
    margin-top: 0;
    color: #333;
    font-size: 12px;
    line-height: 1.3;
  font-weight: 600;
      margin-bottom: 4px;
}
.pop-cont {
    margin-top: 10px;
}
#pbb_popupmodal .pbb_popup .popclose {
display:none;
}

.pbb_popup .popclose:hover {
  color: #f94;
}

#pbb_popupmodal .prodimg img {
    width: 100%;
}
.pop-flex-meowsi {

    margin-top: 24px;
}
.pop-flex-meowsi .swiper-slide {
width: calc(33% - 12px);
    max-width: calc(33% - 12px);
    flex-grow: 1;
    flex-shrink: 0;
    padding: 0 6px;
}
.popprice-item--sale {
    color: #044b9a;
    font-weight: 600;
    margin-left: 6px;
    margin-right: 4px;
}
  .prodimg{
    position:relative;
  }
span.poppercent_discount {
    background: #00b507;
    color: #fff;
    padding: 0px 4px;
    position: absolute;
    right: 0;
    font-size: 10px;
    line-height: 2;
    border-radius: 2px 2px;
}
.popprice-item--regular {
    color: #5c6873;
}
.popprice__sale {
    font-size: 14px;
}
.swiper-button-next.swiper-button-disabled, .swiper-button-prev.swiper-button-disabled{
  display:none !important;
}
  .pop-flex-meowsi .swiper-button-next {
    right: 10px !important;
    width: 35px!important;
    height: 35px!important;
    background: #fff;
    box-shadow: 0 0 6px 3px rgb(0 0 0 / 5%);
    border-radius: 50%;
    outline: 0;
    margin-top: -26px;
}

  .pop-flex-meowsi .swiper-button-prev {
    left: 10px !important;
    width: 35px!important;
    height: 35px!important;
    background: #fff;
    box-shadow: 0 0 6px 3px rgb(0 0 0 / 5%);
    border-radius: 50%;
    outline: 0;
    margin-top: -26px;
}
  .pop-flex-meowsi .swiper-button-next:after, .pop-flex-meowsi .swiper-button-prev:after {
    color: #151515 !important;
    font-size: 18px!important;
}
  .popthanks {
    display: flex;
    justify-content: center;
    margin-top: 25px;
}
  .popthanks button {
    background: #fff;
    border: unset;
    padding: 6px 18px 6px 18px;
    font-size: 12px;
    font-weight: normal;
    line-height: 1.3;
    border-radius: 4px;
    color: #151515;
    cursor: pointer;
    width:120px;
    border:1px solid #151515;
}
.popthanks button:hover{
  background-color:#151515;
  color:#fff;
}
  
.bbpp_btn{
  border-radius:4px;
  height:36px;
  min-height:36px;
  max-width:100%;
  width:100%;
  box-sizing:border-box;
  background-color:#F66A1C !important;
}
@media (max-width:1150px){


#pbb_popupmodal .pbb_popup {
    margin-top: 30%;

}

}
@media (max-width:767px){
#pbb_popupmodal {
    /*transform: translateY(100%);
    transition: transform ease-out 0.5s;
  display:unset;*/
}
.pop-flex-meowsi .swiper-wrapper {
    justify-content: unset;
}
  div#pbb_popupmodal.pbb_overlaypop {
    transform: translateY(0);
    display:unset;
}
#pbb_popupmodal .pbb_poptophead {
    padding: 0 16px;
    text-align: left;
    display: flex;
    justify-content: space-between;
}
#pbb_popupmodal .pbb_popup .popclose {
    font-size: 14px;
    text-decoration: none;
    color: #333;
    cursor: pointer;
    display:block;
font-weight:600;
          display: flex;
        align-items: center;
        gap: 4px;
}
.pbb_poptophead h2 {
    font-size: 16px;
}
  .popthanks {
    display: none;
}
#pbb_popupmodal .pbb_popup {
margin: 0;
        padding: 16px 0;
        background: #fff;
        border-radius: 0px;
        width: 100%;
        bottom: 0;
        left: 0;
        transform: unset;
        top: unset;

}
  .pop-flex-meowsi {
    margin-top: 18px;
    margin-bottom: 15px;
}
  .pop-flex-meowsi .swiper-wrapper {
    gap: 0;
}
  .popclose img {
    width: 10px;
    margin-left: 5px;
}
.pop-flex-meowsi .swiper-slide {
    width: 45%;
    max-width: 45%;
    flex-grow: 1;
    flex-shrink: 0;
    padding: 6px;
}
.pop-flex-meowsi .swiper-slide:first-child {
    padding-left: 12px;
}
.pop-flex-meowsi .swiper-button-next{display:none;}
  .pop-flex-meowsi .swiper-button-prev{
    display:none;
  }
}
</style><div id="pbb_popupmodal">
  <div class="pbb_outeroverlay pbb_outeroverlayactive"></div>
  <div class="pbb_popup">
    <!--button class="popclose">×</button-->
    <div class="pbb_poptophead">

      <h2>Meowsi Protein-Rich Treats</h2>
      <div class="popclose"><svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.08076 9.08076C8.57308 9.58844 8.57308 10.4116 9.08076 10.9192L17.3539 19.1924C17.8616 19.7001 18.6847 19.7001 19.1924 19.1924C19.7001 18.6847 19.7001 17.8616 19.1924 17.3539L11.8385 10L19.1924 2.64609C19.7001 2.13841 19.7001 1.31529 19.1924 0.807612C18.6847 0.299931 17.8616 0.299931 17.3539 0.807612L9.08076 9.08076ZM11 8.7H10V11.3H11V8.7Z" fill="#101010"></path>
      <path d="M10.9192 10.9192C11.4269 10.4116 11.4269 9.58844 10.9192 9.08076L2.64609 0.807612C2.13841 0.299931 1.31529 0.299931 0.807612 0.807612C0.299931 1.31529 0.299931 2.13841 0.807612 2.64609L8.16152 10L0.807612 17.3539C0.299931 17.8616 0.299931 18.6847 0.807612 19.1924C1.31529 19.7001 2.13841 19.7001 2.64609 19.1924L10.9192 10.9192ZM9 11.3H10V8.7H9V11.3Z" fill="#101010"></path>
      </svg> Close</div>
    </div>
    <div class="pop-flex-meowsi" id="pbb_cartpopinner">

    <!-- slider code -->  
             
    <div class="swiper-container" id="pbb_drawepopslid">
      <div class="swiper-wrapper pbb_innersip">
        
    
    
    
      </div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>
    <!-- slider code ends -->
      
    </div>

    <div class="popthanks">
      <button id="popthnks">No Thanks</button>
    </div>
  </div>
</div><script>
         var swiper = new Swiper("#pbb_popupmodal .pop-flex-meowsi .swiper-container", {
            slidesPerView: "auto",
            spaceBetween: 0,
            paginationClickable: true,
            slideToClickedSlide: false,
            observer: true,
            a11y: false,
            observeParents: true,
            navigation: {
              nextEl: '#pbb_popupmodal .pop-flex-meowsi .swiper-button-next',
              prevEl: '#pbb_popupmodal .pop-flex-meowsi .swiper-button-prev',
            },
          });
        
      /*\$(document).ready(function(){
       \$('#pbb_popupmodal').show();
    });*/
    
    \$(document).on('click', '.cart_free_popup', function () {
       \$('#pbb_popupmodal').show();
       });
    
        \$(document).on('submit','.pbb_popup form',function(){
          setTimeout(function(){
           \$('#pbb_popupmodal').hide();
          },2000);
  
});
      \$(".popclose,#popthnks, .pbb_outeroverlayactive").click(function () {
            \$('#pbb_popupmodal').hide();
        });
      </script><script>
\$('document').ready(function(){
   clevertap.event.push("Page Viewed", {
      "Page URL":"https://headsupfortails.com/",
     
      "Page Category":"Home",
      "Page Name":"Home Page",
     
      "Date": new Date()
    });
});
</script><section id="shopify-section-otp-section" class="shopify-section section">
    <style>
      .simply-otp-wrapper {
        display: block;
        
      }
      .otp-loader {
        border: 16px solid #f3f3f3; /* Light grey */
        border-top: 16px solid #3498db; /* Blue */
        border-radius: 50%;
        width: 120px;
        height: 120px;
        animation: spin 2s linear infinite;
        margin:20px auto;
      }
  
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
    
      <div class="otp-popup-wrapper otp-popup-wrapper-js">
        <div class="otp-popup-inner otp-popup-inner-js">
          <div class="otp-popup-close-wrapper">
            <div class="otp-popup-close-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 413.348 413.348">
                <path d="M413.348 24.354L388.994 0l-182.32 182.32L24.354 0 0 24.354l182.32 182.32L0 388.994l24.354 24.354 182.32-182.32 182.32 182.32 24.354-24.354-182.32-182.32z"></path>
              </svg>
            </div>
          </div>
          <div class="sotp-widget"></div>
        </div>
      </div>
      <script>
        popupClickEvent = () => {
          let closePopupBtn = document.querySelector('.otp-popup-close-wrapper');
          closePopupBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            sotpPopUpCloseOpen(false);
          })
          document.addEventListener("click", (e) => {
            let target = e.target;
            if (target.closest('.otp-popup-js') || target.classList.contains('otp-popup-js')) {
              e.preventDefault();
              sotpPopUpCloseOpen(true);
            }
          });
        }
        sotpPopUpCloseOpen = (data = false) => {
          const popupWrapper = document.querySelector('.otp-popup-wrapper');
          if (popupWrapper) {
            if (data) {
              popupWrapper.classList.add('active');
              document.querySelector('body').classList.add('overflow-hidden');
              document.querySelector('html').classList.add('overflow-hidden');
            } else {
              popupWrapper.classList.remove('active');
              document.querySelector('body').classList.remove('overflow-hidden');
              document.querySelector('html').classList.remove('overflow-hidden');
            }
          }
        }
        popupClickEvent();
      </script>
    
    <div id="otp-original-login" style="display:none"><form method="post" action="/account/login" id="sotp-form" accept-charset="UTF-8" data-login-with-shop-sign-in="true" name="login" class="sotp-form"><input type="hidden" name="form_type" value="customer_login"><input type="hidden" name="utf8" value="✓"><input type="email" id="otp-original-email" name="customer[email]">
        <input type="password" id="otp-original-password" name="customer[password]">
        <input type="hidden" name="return_url" id="otp-return_to">
        <button type="submit" id="otp-original-submit">Login</button></form></div>
    <div id="recaptcha-container"></div>
    <link href="//headsupfortails.com/cdn/shop/t/937/assets/otp-login.css?v=82417999182917910141782735767" rel="stylesheet" type="text/css" media="all">	
    <script>
      window.simplyOtp = window.simplyOtp || {};
      window.simplyOtp.designMode = 1;
   // window.simplyOtp.designMode = 0;
  window.simplyOtp.wrapperHtml = \`<div class="olWrapper" data-selected-country="in" style="--otp-login-btn-color:#000000; display: flex;">
    <div class="ol">
        
        
        <div class="login-box step-box-wrapper" data-active="mobile">
            <h3 class="login-header">Login with OTP</h3>
            <p class="login-description">Enter your log in details</p>
            
            <div class="other-options-box hideBox">
                
                <div class="other-options-wrap">
                    <div class="other-option-inner mobile-no-inner" data-current="mobile">
                        <p class="text-wrap">Mobile No.</p>
                    </div>
                    <div class="other-option-inner email-no-inner" data-current="email">
                        <p class="text-wrap">Email</p>
                    </div>
                    
                    <div class="other-option-inner whatsapp-no-inner hideBox" data-current="whatsapp">
                        <p class="text-wrap">Whatsapp</p>
                    </div>
                    
                </div>
            </div>
            
            <div class="login-inputBox">
                
                <div class="input-box-content mobile-no-inner active" data-current="mobile">
                    <div class="country-selector-main">
                        <div class="selected-country">
                            <div class="country-flag-box">
                                <span class="country-flag in"></span>
                            </div>
                        </div>
                        
                        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L7 7L13 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        
                    </div>
                    <ul class="country-selector-list" aria-label="List of countries"><li class="active" data-dial-code="91" data-country-code="in">
                        <div class="country-flag-box">
                            <div class="country-flag in"></div>
                        </div>
                        <span class="country-name">India</span>
                        <span class="dial-code">+91</span>
                    </li></ul>
                    <input class="olInput user-name-input" placeholder="Phone number" maxlength="10" name="phone" type="number">
                </div>
                
                <div class="input-box-content email-no-inner" data-current="email">
                    <input class="olInput user-name-input" placeholder="Email Id" maxlength="" name="email" type="email">
                </div>
                
                <div class="input-box-content whatsapp-no-inner hideBox" data-current="whatsapp">
                    <div class="country-selector-main">
                        <div class="selected-country">
                            <div class="country-flag-box">
                                <span class="country-flag in"></span>
                            </div>
                        </div>
                        
                        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L7 7L13 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        
                    </div>
                    <ul class="country-selector-list" aria-label="List of countries"><li class="active" data-dial-code="91" data-country-code="in">
                        <div class="country-flag-box">
                            <div class="country-flag in"></div>
                        </div>
                        <span class="country-name">India</span>
                        <span class="dial-code">+91</span>
                    </li></ul>
                    <input class="olInput user-name-input" placeholder="Whatsapp number" maxlength="10" name="whatsapp" type="number">
                </div>
            </div>
            <button class="send-btn otp-btn" style="color: rgb(255, 255, 255); background: rgb(0, 0, 0);">
                <span>Request OTP</span>
                
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 5L19 12L12 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
                
            </button>
            
            
        </div>
        <div class="verify-box step-box-wrapper hideBox">
            <h3 class="login-header">Enter OTP</h3>
            <p class="verify-box-details login-description">The OTP is sent on  <span>Mobile number</span></p>
            <div class="mn-container">
                <p class="user-details">+91 999999999</p>
                
                <svg class="edit-phone bi bi-pencil-fill" fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207l6.5-6.5zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.499.499 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11l.178-.178z"></path>
                </svg>
                
            </div>
            <input class="verify-otp-id" name="olOtpId" type="hidden">
            <input class="phoneNo" name="phoneNo" type="hidden">
            <div class="verify-content">
                <input type="tel" autocomplete="one-time-code" class="otp-input-main otp-input otp6" maxlength="6">
            </div>
            <button class="verify-btn otp-btn" style="color: rgb(255, 255, 255); background: rgb(0, 0, 0);">
                <span>Verify OTP</span>
                
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 5L19 12L12 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
                
            </button>
            <div class="resend-otp" id="resend-otp">
                <p>Didn't Receive the OTP?</p>
                <a class="resend-btn disabled">Resend OTP</a>
                <p class="count-down-otp"></p>
            </div>
        </div>
        <div class="update-user-box step-box-wrapper hideBox">
            <h3 class="login-header">Enter Account Details</h3>
            <div class="login-inputBox">
                <div class="input-box-content">
                    <input id="first-name" class="olInput update-user-first-name-input" maxlength="" name="name" type="text">
                    <label for="first-name" class="input__label">First Name</label>
                </div>
            </div>
            <div class="login-inputBox">
                <div class="input-box-content">
                    <input id="last-name" class="olInput update-user-last-name-input" maxlength="" name="name" type="text">
                    <label for="last-name" class="input__label">Last Name</label>
                </div>
            </div>
            <div class="login-inputBox">
                <div class="input-box-content">
                    <input id="email-id" class="olInput update-user-email-input" maxlength="" name="email" type="email" required="">
                    <label for="email-id" class="input__label">Email</label>
                </div>
            </div>
            <span class="error-message hideBox">Please enter a valid email</span>
            <div class="login-inputBox">
                
                <div class="input-box-content mobile-no-inner active" data-current="mobile">
                    <div class="country-selector-main">
                        <div class="selected-country">
                            <div class="country-flag-box">
                                <span class="country-flag in"></span>
                            </div>
                        </div>
                        
                        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L7 7L13 1" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        
                    </div>
                    <ul class="country-selector-list" aria-label="List of countries"><li class="active" data-dial-code="91" data-country-code="in">
                        <div class="country-flag-box">
                            <div class="country-flag in"></div>
                        </div>
                        <span class="country-name">India</span>
                        <span class="dial-code">+91</span>
                    </li></ul>
                    <input class="olInput user-name-input" placeholder="Phone number" maxlength="10" name="phone" type="number">
                </div>
            </div>
            <span class="error-message-phone hideBox">Please enter a valid Phone Number</span>
            <input class="otp-id" name="otp_id" type="hidden">
            <div class="update-checkbox-wrapper">
                <input class="input-checkbox marketing-option" type="checkbox" value="1" checked="checked" name="" id="marketing">
                <label class="checkbox-main-label" for="marketing">keep me updated on new updates, exclusive offers<p></p>
                </label></div>
                <div class="button-wrapper">
                    <button class="update-btn otp-btn" style="color: rgb(255, 255, 255); background: rgb(0, 0, 0);">
                        <span>Update</span>
                        
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 5L19 12L12 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                        
                    </button>
                </div>
            </div>
        </div>
        <div class="loader">
            <div class="loader-innerDiv"></div>
        </div>
    </div>\`;
      window.simplyOtp.initializeCss = () => {
        simplyOtp.cartJson = {"note":null,"attributes":{},"original_total_price":0,"total_price":0,"total_discount":0,"total_weight":0.0,"item_count":0,"items":[],"requires_shipping":false,"currency":"INR","items_subtotal_price":0,"cart_level_discount_applications":[],"checkout_charge_amount":0};
        window.olWrapper = document.querySelectorAll('.olWrapper');
        olWrapper.forEach(ele => ele.style.display = "none")
  
  // If available then change olWrapper display property
  
  /* Load css */
        var cssId = 'myCss'; // you could encode the css path itself to generate id..
        if (!document.getElementById(cssId)) {
          var head = document.getElementsByTagName('head')[0];
          var link = document.createElement('link');
          link.id = cssId;
          link.rel = 'stylesheet';
          link.type = 'text/css';
          link.href = "//headsupfortails.com/cdn/shop/t/937/assets/otp-login.css?v=82417999182917910141782735767";
          link.media = 'all';
          head.appendChild(link);
        }if (Shopify.designMode) {
          document.addEventListener("shopify:section:load", () => {
            let olWrapperDiv = document.querySelectorAll('.olWrapper'); // Parent element
            if (olWrapperDiv) { // To check css is available in the DOM or not
              olWrapperDiv.forEach(ele => ele.style.display = "flex") // If available then change olWrapper display property
            }
          });
        }
      }
      window.simplyOtp.signUpEvent = (data) => {
        
          console.log('signup', data);
        }
        window.simplyOtp.loginEvent = (data) => {
          console.log('login', data);
        }
    </script>
    <script>
      
      simplyOtp.otp_widgets = {"email_offer_enable":true,"btn_bg_color":"#000000","whatsapp_offer_enable":true,"email_placeholder":"Email Id","phone_enable":true,"account_title":"Enter Account Details","enable_countries":"IN","phone_placeholder":"Phone number","sms_offer_enable":true,"whatsapp_placeholder":"Whatsapp number","btn_text_color":"#ffffff","login_sub_title":"Enter your log in details","whatsapp_enable":false,"login_title":"Login with OTP","email_enable":false,"marketing_text":"keep me updated on new updates, exclusive offers","otp_title":"Enter OTP","otp_sub_title":"The OTP is sent on "};
      
      
      simplyOtp.custom_fields = [];
    
      simplyOtp.language = {
        loginSubTitle: simplyOtp.otp_widgets.login_sub_title,
        loginTitle: simplyOtp.otp_widgets.login_title,
        phoneEnable: simplyOtp.otp_widgets.phone_enable,
        emailEnable: simplyOtp.otp_widgets.email_enable,
        whatsappEnable: simplyOtp.otp_widgets.whatsapp_enable,
        phonePlaceholder: simplyOtp.otp_widgets.phone_placeholder,
        emailPlaceholder: simplyOtp.otp_widgets.email_placeholder,
        whatsappPlaceholder: simplyOtp.otp_widgets.whatsapp_placeholder,
        otpTitle: simplyOtp.otp_widgets.otp_title,
        otpSubTitle: simplyOtp.otp_widgets.otp_sub_title,
        accountTitle: simplyOtp.otp_widgets.account_title,
        marketingText: simplyOtp.otp_widgets.marketing_text,
        emailOfferEnable: simplyOtp.otp_widgets.email_offer_enable,
        phoneOfferEnable: simplyOtp.otp_widgets.sms_offer_enable,
        whatsappOfferEnable: simplyOtp.otp_widgets.whatsapp_offer_enable,
        enableCountries: simplyOtp.otp_widgets.enable_countries,
        otherOptionText: "Or Login Using",
        btn_bg_color: simplyOtp.otp_widgets.btn_bg_color,
        btn_text_color: simplyOtp.otp_widgets.btn_text_color,
        fname_required:false,
        lname_required:false,
        email_required:true,
        phone_required:true,
        updateBtnText: "Update",
        requestOTP : "Request OTP",
        emText : "Email",
        waText : "WhatsApp",
        phText : "Phone",
        emTextError : "Please enter a valid email",
        phTextError : "Please enter a valid Phone Number",
        fnameTextError : "Please enter First Name",
        lnameTextError : "Please enter Last Name",
        fnameText : "First Name",
        lnameText : "Last Name",
        verifyOTPText : "Verify OTP",
        resendOTPText : "Resend OTP",
        didNotReceiveOTPText : "Didn't Receive the OTP?",
      };
      let ec = simplyOtp.language.enableCountries.split(',');
      simplyOtp.settings = {
        pageUrl: location.href,
        onlyOTPNoLogin : false,
        multipass_enabled : false,
        skipPage3 : false,
        goKwik:false,
        onlyIndia: false,
        selectedCountry: ec[0].toLowerCase(),
        primaryColor: simplyOtp.otp_widgets.btn_bg_color,
        resendTime: 30,
        image: simplyOtp.otp_widgets.image_url
          ? simplyOtp.otp_widgets.image_url
          : null
      };
      simplyOtp.permanentDomain = "headsupfortails.myshopify.com";
      simplyOtp.myFirebaseApi = '';
    </script>
    <script src="//headsupfortails.com/cdn/shop/t/937/assets/otp-login.js?v=121688986940909905431782735767" type="text/javascript" defer="defer"></script>
  
  </section><script>
  window.merchantInfo  = {
    mid: "19g6jlryxc1xi",
    environment: "production",
    type: "merchantInfo",
  }
  function getCustomerId() {
    
    return null
    
  }

  function getThemeId() {
    
    return 140844466238;
    
  }

  let token = null;

  function updateDOM(isKwikpassLogin = true) {
    token = getValueFromCookiesOrLocalStorage(XGokwikCoreToken(window.merchantInfo.environment));
    const isLogout = sessionStorage.getItem('isLogout');
    const phoneNumber = getValueFromCookiesOrLocalStorage('notify_phone_number');

    if ((!token && !isLogout) || (token && !phoneNumber)) {
       openIframe('kp_sso_token')
    }

    // shopify logout
    const logoutLink = document.querySelectorAll('a[href*="/account/logout"]');
    logoutLink.forEach((element) => {
        element.addEventListener("click", (event) => {
          event.preventDefault()
          handleLogout()
        })
    });

    const logoutElement =  document.getElementById('logout-button-desktop')

    if(logoutElement) logoutElement.addEventListener('click', handleLogout);
  }

   let isElementsWithAccountClickable = true;

    const elementsWithAccount = document.querySelectorAll('a[href="/account"]');
    elementsWithAccount.forEach((element) => {
        element.addEventListener('click', async (e) => {
          e.preventDefault();
        const customerId = getCustomerId()
          token = getValueFromCookiesOrLocalStorage(XGokwikCoreToken(window.merchantInfo.environment));
          if(token && customerId!=null){
            window.location.href = "/account"
          }else{
            handleKpAndShopifyLogin("/account")
          }
        });
    });


  /* This code is reusable to all merchants except breakpoint */

  // Add a click event listener to the document

  document.addEventListener('DOMContentLoaded', function() {
    updateDOM();
  });

  window.addEventListener('update-dom', function() {
    updateDOM();
  });
</script><script defer="" src="https://pdp.gokwik.co/kwikpass/kwikpass-core-functions-min.js"></script><script defer="" src="https://pdp.gokwik.co/kwikpass/plugin/build/kp-merchant-v2.js"></script><script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script><script>
\$(document).on('click','.sdp_cartPinCodeWidget button', function(){
      
      \$('.sdp_CPE').show();
    	var sdp_cartPinCode = \$('.sdp_cartPinCodeWidget input').val(); //110033
        var reg = /^[0-9]+\$/;
        if (sdp_cartPinCode == '') {
            errorMessage = "*Zipcode required!";
            \$('.sdp_CPE').css('color','red');
          	\$('.sdp_CPE').text(errorMessage);
        } else if ((sdp_cartPinCode.length) < 6 || (sdp_cartPinCode.length) > 6) {
            errorMessage = "*zipcode should only be 6 digits";
            \$('.sdp_CPE').css('color','red');
          	\$('.sdp_CPE').text(errorMessage);
          
        } else if (!reg.test(sdp_cartPinCode)) {
            errorMessage = "*zipcode should be numbers only";
            \$('.sdp_CPE').css('color','red');
          	\$('.sdp_CPE').text(errorMessage);
          
        } else {
          window.sessionStorage.setItem("DTL_pin", sdp_cartPinCode);
            errorMessage = "Loading...";
          	\$('.sdp_CPE').css('color','#333333');
          	\$('.sdp_CPE').text(errorMessage);

            \$(".cartShipmentCount").html("Checking delivery details...");
            
          	sdpGetCartDetails();
      }
      
});

</script><script>
async function fetchAndReplaceHtml(newContentBlock) {
  const url = window.Shopify.routes.root + 'cart?section_id=cart-drawer';
  const response = await fetch(url);
  const responseText = await response.text();
  const newHtml = new DOMParser().parseFromString(responseText, "text/html").getElementById('CartDrawer').innerHTML;
  document.getElementById(newContentBlock).innerHTML = newHtml;

  // reinit swipers
  new Swiper(".CFP_outer.crd_widget1 .swiper-container", {
    slidesPerView: "auto",
    spaceBetween: 0,
    observer: true,
    observeParents: true,
    navigation: {
      nextEl: '.CFP_outer.crd_widget1 .swiper-button-next',
      prevEl: '.CFP_outer.crd_widget1 .swiper-button-prev',
    },
  });
  new Swiper(".CFP_outer.crd_widget2 .swiper-container", {
    slidesPerView: "auto",
    spaceBetween: 0,
    observer: true,
    observeParents: true,
    navigation: {
      nextEl: '.CFP_outer.crd_widget2 .swiper-button-next',
      prevEl: '.CFP_outer.crd_widget2 .swiper-button-prev',
    },
  });
    var swiper = new Swiper(".sdp_foundation_outer .swiper-container", {
        slidesPerView: "auto",
        spaceBetween: 0,
       observer: true,
      observeParents: true,
      navigation: {
        nextEl: '.sdp_foundation_outer .swiper-button-next',
        prevEl: '.sdp_foundation_outer .swiper-button-prev',
      },
     });

      var swiper = new Swiper("#cartUpsellSwiper", {
       slidesPerView: 'auto',
      spaceBetween: 8,
      grabCursor: true,
      navigation: {
        prevEl: '#cuPrev',
        nextEl: '#cuNext',
        disabledClass: 'swiper-button-disabled',
      }
     });

  return newHtml;
}

async function aftercouponReplaceHtml(newContentBlock) {
  const url = window.Shopify.routes.root + 'cart?section_id=cart-drawer';
  const response = await fetch(url);
  const responseText = await response.text();
  const newHtml = new DOMParser().parseFromString(responseText, "text/html").getElementById('CartDrawer').innerHTML;
  document.getElementById(newContentBlock).innerHTML = newHtml;

  highlightAppliedCoupons();

    var swiper = new Swiper(".sdp_foundation_outer .swiper-container", {
        slidesPerView: "auto",
        spaceBetween: 0,
       observer: true,
      observeParents: true,
      navigation: {
        nextEl: '.sdp_foundation_outer .swiper-button-next',
        prevEl: '.sdp_foundation_outer .swiper-button-prev',
      },
     });
       new Swiper(".CFP_outer.crd_widget1 .swiper-container", {
    slidesPerView: "auto",
    spaceBetween: 0,
    observer: true,
    observeParents: true,
    navigation: {
      nextEl: '.CFP_outer.crd_widget1 .swiper-button-next',
      prevEl: '.CFP_outer.crd_widget1 .swiper-button-prev',
    },
  });
   var swiper = new Swiper("#cartUpsellSwiper", {
       slidesPerView: 'auto',
      spaceBetween: 8,
      grabCursor: true,
      navigation: {
        prevEl: '#cuPrev',
        nextEl: '#cuNext',
        disabledClass: 'swiper-button-disabled',
      }
     });
     
  return newHtml;
}

async function aftercouponReplaceHtml_coupon(newContentBlock) {
  const url = window.Shopify.routes.root + 'cart?section_id=cart-drawer';
  const response = await fetch(url);
  const responseText = await response.text();
  const newHtml = new DOMParser().parseFromString(responseText, "text/html").getElementById('cart_discoun_drawer').innerHTML;
  document.getElementById(newContentBlock).innerHTML = newHtml;

  highlightAppliedCoupons();
  return newHtml;
}

// ----------------------
// Coupon Button Handling
// ----------------------

let appliedDiscounts = [];


// helper to refresh highlight/UI
function refreshAfterUpdate() {

          setTimeout(() => { 

           aftercouponReplaceHtml_coupon('cart_discoun_drawer');
          
          }, 2000);

  
}

// Core: try add a coupon safely (manual flow, same as drawer apply)
// ----------------------
function disManualApply(code) {
  code = code.trim().toUpperCase();
  if (!code) return;
 \$('.applyManualCoupon').addClass('copycoupnsdrawerloader');
  // prevent re-applying same code via manual input
  if (appliedDiscounts.includes(code)) {
    \$('.cartDiscounerror').text(\`Coupon "\${code}" is already applied.\`);
    \$('.cartDiscountsuccess').text('');
    refreshAfterUpdate();
    return;
  }

  // First try applying ONLY this code
  \$.ajax({
    type: 'POST',
    url: '/cart/update.js',
    contentType: 'application/json',
    data: JSON.stringify({ discount: code }),
    dataType: 'json',
    success: function (data) {
      let isValid = false;

      if (data.discount_codes && data.discount_codes.length > 0) {
        data.discount_codes.forEach(c => {
          if (c.code.toUpperCase() === code && c.applicable) isValid = true;
        });
      }

      if (isValid) {
        // success: applied only this manual code
        appliedDiscounts = [code];
        
        \$('.cartDiscountsuccess').text(\`Coupon "\${code}" Applied\`);
        \$('.cartDiscounerror').text('');
        if (\$('.manualCoupon').length) \$('.manualCoupon').val('');
        setTimeout(() => { \$('.cartDiscountsuccess').text('');
            \$('.applyManualCoupon').removeClass('copycoupnsdrawerloader');
           }, 2000);
        refreshAfterUpdate();
      } else {
        // fail: restore old applied coupons
        \$('.cartDiscounerror').text(\`Coupon "\${code}" is not valid.\`);
        \$('.cartDiscountsuccess').text('');

        // reapply the previous discounts so nothing is lost
        if (appliedDiscounts.length > 0) {
          \$.ajax({
            type: 'POST',
            url: '/cart/update.js',
            contentType: 'application/json',
            data: JSON.stringify({ discount: appliedDiscounts.join(',') }),
            dataType: 'json',
            complete: function () {
              refreshAfterUpdate();
            }
          });
        } else {
          refreshAfterUpdate();
        }
      }
    },
    error: function (err) {
      \$('.cartDiscounerror').text('Error: ' + (err.responseText || err.statusText));
    }
  });
}


// ----------------------
// Drawer toggle flow (apply/remove from coupon card)
// ----------------------
function drawerToggle(code, \$btn) {
  code = code.trim().toUpperCase();

  // If already applied -> remove (toggle)
  if (\$btn.hasClass('appliedCoupon') || appliedDiscounts.includes(code)) {
    // remove this code from appliedDiscounts
    const newList = appliedDiscounts.filter(c => c !== code);

    \$.ajax({
      type: 'POST',
      url: '/cart/update.js',
      contentType: 'application/json',
      data: JSON.stringify({ discount: newList.join(',') }),
      dataType: 'json',
      success: function () {
        appliedDiscounts = newList;
        //\$btn.removeClass('appliedCoupon activeappliedCoupon');
        //\$btn.find('.cpycod').text('Apply');
        \$('.cartDiscountsuccess').text(\`Coupon "\${code}" Removed\`);
        \$('.cartDiscounerror').text('');
        setTimeout(() => { \$('.cartDiscountsuccess').text('') }, 2000);
        \$('.copycoupnsdrawer').removeClass('copycoupnsdrawerloader');
        
        refreshAfterUpdate();
      },
      error: function (err) {
        \$('.cartDiscounerror').text('Error removing coupon: ' + (err.responseText || err.statusText));
        refreshAfterUpdate();
      }
    });
    return;
  }

  // Otherwise apply via drawer button, similar to previous behavior (single apply)
  \$.ajax({
    type: 'POST',
    url: '/cart/update.js',
    contentType: 'application/json',
    data: JSON.stringify({ discount: code }),
    dataType: 'json',
    success: function (data) {
      let isValid = false;
      if (data.discount_codes && data.discount_codes.length > 0) {
        data.discount_codes.forEach(c => {
          if (c.code.toUpperCase() === code && c.applicable) isValid = true;
        });
      }

      if (isValid) {
        appliedDiscounts = [code];
        
        \$('.cartDiscountsuccess').text(\`Coupon "\${code}" Applied\`);
        \$('.cartDiscounerror').text('');
        setTimeout(() => { \$('.cartDiscountsuccess').text('') }, 2000);
      } else {
        \$('.cartDiscounerror').text(\`Coupon "\${code}" is not valid.\`);
      }
      refreshAfterUpdate();
    },
    error: function (err) {
      \$('.cartDiscounerror').text('Error: ' + (err.responseText || err.statusText));
      refreshAfterUpdate();
    }
  });
}

\$(document).on('click', '.copycoupnsdrawer', function () {
  let \$btn = \$(this);
  let code = \$btn.data('code') || '';
  \$(this).addClass('copycoupnsdrawerloader');
  drawerToggle(code, \$btn);

  
});


\$(document).on('click', '.check_cartapplied', function () {
  setTimeout(() => { aftercouponReplaceHtml('CartDrawer'); }, 2000);
});
\$(document).on('click', '.applyManualCoupon', function () {
  let code = (\$('.manualCoupon').val() || '').trim();
  if (!code) {
    \$('.cartDiscounerror').text('Please enter a coupon code');

      setTimeout(() => { 
          \$('.cartDiscounerror').text('');
       }, 2000);
    return;
  }
  disManualApply(code);
});

// Optional: allow Enter key to trigger manual apply
\$(document).on('keydown', '.manualCoupon', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    \$('.applyManualCoupon').trigger('click');
  }
});

// ----------------------
// Highlight applied coupons on load
// ----------------------
function highlightAppliedCoupons() {
  \$.getJSON('/cart.js', function (cart) {
    let activeCodes = [];
    if (cart.discount_codes && cart.discount_codes.length > 0) {
      cart.discount_codes.forEach(function (d) {
        if (d.applicable) activeCodes.push(d.code.toUpperCase());
      });
    }
    appliedDiscounts = activeCodes;

    // loop coupon buttons in drawer (update UI)
  /*  \$('.cart-drawer .copycoupnsdrawer, .cart_discoun_drawer .copycoupnsdrawer').each(function () {
      let \$btn = \$(this);
      let code = (\$btn.data('code') || '').toUpperCase();
      let \$parent = \$btn.closest('.cart_coupon_single');

      if (activeCodes.includes(code)) {
        \$btn.addClass('appliedCoupon activeappliedCoupon');
        \$btn.find('.cpycod').text('Remove');
         \$btn.find('.cpycod_outer').text('Applied');
        \$parent.addClass('activeappliedCoupon');
      } else {
        \$btn.removeClass('appliedCoupon activeappliedCoupon');
        \$btn.find('.cpycod').text('Apply');
        \$parent.removeClass('activeappliedCoupon');
      }
    });*/
  });
}



\$(document).on('click', '.cart_viewall', function (e) {
  e.preventDefault();
  \$('.cart_discoun_drawer').show();
   aftercouponReplaceHtml_coupon('cart_discoun_drawer');
});

\$(document).on('click', '.cart_backicon', function (e) {
  e.preventDefault();
  \$('.cart_discoun_drawer').hide();
   \$('.cartDiscountsuccess').text('');
    \$('.cartDiscounerror').text('');
   aftercouponReplaceHtml('CartDrawer');
  //setTimeout(() => { aftercouponReplaceHtml('CartDrawer'); }, 500);
  setTimeout(() => { sdpGetCartDetails(); getWalletBalance(); }, 1000);
});
/*
\$(document).on('keyup', '.cartdiscInput', function () {
  \$('.cart_coupon-input').addClass('inputborder_cartd');
});
*/


\$(document).ready(function () {
  highlightAppliedCoupons();
});

function Happy_items(p_id){
  \$.ajax({
    type: 'POST',
    url: '/cart/add.js',
    data: {
      quantity: 1,
      id: p_id
    },
      dataType: 'json',
      success: function (data) {
       //\$('.CFP_pro_btns div').text('Added');
       \$("[data-id="+p_id+"]").text('Adding');
       fetchAndReplaceHtml('CartDrawer');
        
       
        setTimeout(() => {
          sdpGetCartDetails();
          getWalletBalance();
        }, 1000);

     }

    })
}
function sdpGetCartDetails(){
  
  let dtlCartItems = [];
  let dtl_vart_id;
  let dtl_vart_qty;
  let dtl_per = 'No';
  var dtl_arry = {};
  let dtl_request_no = 1234;
  let dtl_zipcode = "";
  if (sessionStorage.getItem("DTL_pin") != null) {
    dtl_zipcode = sessionStorage.getItem("DTL_pin");
  }
 
  if(dtl_zipcode.length == 6){
    // content update in widget 
    \$(".sdp_cartDeliveryHeading").html("Deliver to <b>"+dtl_zipcode+"</b>");
    \$(".sdp_cartPinCodeWidget input").val(dtl_zipcode);
    //\$(".sdp_cartPinCodeWidget button").html("Change Pincode");
    
      \$.ajax({
    type: 'GET',
    url: '/cart.js',
    dataType: 'json',
    success: function (cartResponse) {
      //console.log(cartResponse);
      if(cartResponse.items.length >= 1){
        \$.each(cartResponse.items, function( key, value ) {
          
          if(value.gift_card != true){
            
            dtl_vart_id = value.id;
            dtl_vart_qty = value.quantity;
        
            if((value.title.indexOf('Personalised') != -1) || (value.title.indexOf('Made to Order') != -1)){
              dtl_per = "Yes"; 
            }else{
              dtl_per = "No";
            }
            dtl_arry = {
             "variant_id": dtl_vart_id,
              "quantity": dtl_vart_qty,
              "is_personalised":dtl_per
            }
            dtlCartItems.push(dtl_arry);
            
          }
          
        })
      }  

      // ajax code 
        var settings = {
          //"url": "https://logistic.headsupfortails.com/polls/api/v1/order_delivery_location/",
          "url": "https://api.headsupfortails.com/v1/order/edt-shipment-count",
          "method": "POST",
          "timeout": 0,
          "headers": {
            "Content-Type": "application/json",
            "hpc-api-access-token": "sqe24re913hf3r423y0933wexweufnw753903h649fdjv34vqaonc950wr9vn3cmm9056odjwtue3u6i3i64qa2",
          },
          "data": JSON.stringify({
            "request_no": dtl_request_no,
            //"API_Source": "Cart,",
            "pin_code": dtl_zipcode,
            //"state": "",
            //"api_source": "Cart",
            "line_items": dtlCartItems
          }),
        };
        
     
      
      
        \$.ajax(settings).done(function(response) {
          
    	
          	var dtlStatus = response.code;
          	
    
    		 if (dtlStatus == 200) {
               var dtl_response_arr = response.data.response; 
               \$(".sdp_CPE").hide();
                \$(".sdp_cartPinCodeOverlay").hide();
                \$(".sdp_cartPinCodeForm").hide(); 
                if(response.data.shipment_count > 1){
                    \$(".cartShipmentCount").html("This order will be delivered in "+response.data.shipment_count+" shipments.").show();
                }
               
               //var dtl_cart_html;
               \$.each(dtl_response_arr, function( key, value ) {
                 
                //console.log('caste: ' + value.max_edt + ' | id: ' +value.variant_id);
                  var dtl_date = value.min_edt; 
                  var dtl_pickup = value.self_pickup;
                  var dtl_Storeloc = value.items[0].loc_code;
                 var dtl_spilt_sku = value.items.length;
                 var DTL_days_range = value.items[0].edt_days;
                 var dtl_max_date = value.max_edt;
                 
                 var dtl_wh_option = value.items[0].within_warehouse_region;
                 
                 var dtl_text1= "Delivered by";
              		dtl_max_date = new Date(dtl_max_date).toDateString();
                 
                  // date format 
                  var dtl_date = new Date(dtl_date).toDateString();
                  var dtlTodayDate = new Date().toDateString();
                  const dtlTomorrowDate = new Date()
                  dtlTomorrowDate.setDate(new Date().getDate() + 1);
                  
                  
                  var dtl2days = new Date();
                  dtl2days.setDate(new Date().getDate() + 2);
                  dtl2days = dtl2days.toDateString().split(' ').slice(0,3).join(' ');
    
                   var dtl4days = new Date();
                  dtl4days.setDate(new Date().getDate() + 4);
                  dtl4days = dtl4days.toDateString().split(' ').slice(0,3).join(' ');
    
    
                  if(dtl_date === dtlTodayDate){
                     var dtl_final_date = "Today"; 
                  }else if( dtl_date === dtlTomorrowDate.toDateString()){
                      var dtl_final_date = "Tomorrow";
                  }else{
                      //var dtl_final_date = dtl_date;
                   var dtl_final_date = dtl_max_date;
                  }
                 
                	 if(dtl_date != dtl_max_date){
             	 		dtl_final_date = "Between "+dtl_final_date+" to "+dtl_max_date;
                       dtl_text1 = "Delivery";
               		}
    
                     if(dtl_pickup == "yes") { //new code
                     	 var dtl_cart_html = '<span>'+dtl_text1+'</span> <span>'+dtl_final_date+'</span>';
                     }else{ //new code 
                       
                      //dtl_final_date = "Between "+dtl_final_date+" to "+dtl_max_date;
                          var dtl_cart_html = '<span>Delivered by</span> <span>'+dtl_final_date+'</span>';
                       
                     }
                 
                  // if(dtl_pickup == "yes") {
                   //  dtl_cart_html += '<tr class="dtl_cart_item1"><td colspan="4">Available for Pickup at '+dtl_Storeloc+'</td></tr>';
                  // }
                 
                 //\$(dtl_cart_html).insertAfter( '[data-variant-id="'+value.variant_id+'"]' );
                 \$(".cart_ex_delivery p").show(); // New element
                 //\$('.sdp_cartEDTdate').show();
                 
                 \$('[sdp-data-variant-id="'+value.variant_id+'"]').html(dtl_cart_html);
                 
                 
              });
               
            }else{
               //pincode not serviceable 
                \$('.sdp_CPE').show();
    		    \$('.sdp_CPE').html("Pincode not serviceable"); 
                \$(".cart_ex_delivery p").hide(); // New element
                //\$(".sdp_cartEDTdate").hide();
                \$(".sdp_cartPinCodeWidget span").html("Check delivery time");
                \$(".sdp_cartPinCodeWidget button").html("Check");
            }
          
    	});

      // ajax code ends 
      
    }
  })
  }

}

\$(document).on('click','.sdp_cartListItemQty button, cart-remove-button button', function(){
  setTimeout(function () {
    sdpGetCartDetails();
  }, 2500);
})
</script><script>
  \$("document").ready(function(){
    getWalletBalance();
  })

  function getWalletBalance(){
    
  }
</script><script>
    \$(document).on('click','#crt_wal_copy', function() {
        var wal_code = \$('#crt_wal_code').text();
        navigator.clipboard.writeText(wal_code).then(function() {
            \$('#crt_wal_copy').text('Copied');

            setTimeout(function() {
                \$('#crt_wal_copy').text('Copy');
            }, 2000);
        })
    });
    </script><script>
 /* \$(document).ready(function() {
    \$("#gobackhistory").click(function() {
      var prevhistory = document.referrer; 
      var hpc_history = "headsupfortails.com";

      if (prevhistory && prevhistory.includes(hpc_history)) {
        window.history.back();
      } else {
        window.location.href = 'https://headsupfortails.com/'; 
      }
    });
  }); */

\$(document).ready(function () {
  const storageKey = "pageHistory";
  const currentPage = window.location.href;

  let pageHistory = JSON.parse(localStorage.getItem(storageKey)) || [];

  if (!pageHistory.length || pageHistory[pageHistory.length - 1] !== currentPage) {
    pageHistory.push(currentPage);
    localStorage.setItem(storageKey, JSON.stringify(pageHistory));
  }

  \$("#gobackhistory").on("click", function (e) {
    e.preventDefault(); // Prevent default action

    pageHistory.pop();
    const previousPage = pageHistory.pop();

    if (previousPage) {
      localStorage.setItem(storageKey, JSON.stringify(pageHistory));
      window.location.href = previousPage; // Navigate to the previous page
    } else {
      window.location.href = "/";
    }
  });
});


         
var swiper = new Swiper(".brandSwiper", {
    slidesPerView: 'auto',
    spaceBetween: 16,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
nextEl: ".swiper-button-next",
prevEl: ".swiper-button-prev",
},
});

\$(document).ready(function() {
 var lastScrollTop = 0;
	 \$(window).scroll(function(){
		 var nowScrollTop = \$(this).scrollTop();
		 	if ((nowScrollTop > lastScrollTop) && (nowScrollTop > 0)){
               \$(".wh_top_menu").hide();
		 	} else {
               \$(".wh_top_menu").show();
			}
		 lastScrollTop = nowScrollTop;
		 
	 });


  \$(window).scroll(function() {    
    var scrollmob = \$(window).scrollTop();
    //console.log(scrollmob);
    if (scrollmob >= 5) {
      \$(".mob_logo").addClass("fixed_mob_header");
      \$(".mob_top_search").addClass("fixed_mob_header");
      //\$(".mob_home_header").addClass("home_fixed_mob_header");
      \$(".MSH_outer").addClass("home_fixed_mob_header");
    } else {
      \$(".mob_logo").removeClass("fixed_mob_header");
      \$(".mob_top_search").removeClass("fixed_mob_header");
      //\$(".mob_home_header").removeClass("home_fixed_mob_header");
      \$(".MSH_outer").removeClass("home_fixed_mob_header");
      
    }
}); 

}); 

        
</script><script>
  \$(document).ready(function(){
      const removeHost = (url) => url.replace(/^https?:\\/\\/[^\\/]+/, "");
      var HPE_source_page_url = "/";
      var HPE_previous_page_url = "/";
      //var HPE_platform = "Desktop";
      var HPE_user_id = "NA";  // Need to discuss for Guest user
      var HPE_customer_type = "NA"; // Need to discuss for Guest user
      var HPE_is_new_user = "NA"; // Need to discuss for Guest user
      var login_status = "no";
      var hashed_phone = "NA";
      var PageCurrentUrl = \$(location).attr('href');

      if (window.matchMedia("(max-width: 768px)").matches) {
         var HPE_platform = "M-Web";
         var CatePageType = "Category Page";
      } else {
         var HPE_platform = "D-Web";
        
          var CatePageType = "Home Page";
          
          
      }
    
      

      var referrer = document.referrer || window.location.href; // Use current URL if no referrer
      if (!sessionStorage.getItem("referrerURL")) {
          sessionStorage.setItem("referrerURL", referrer);
          HPE_source_page_url = referrer;
          HPE_previous_page_url = referrer;   
      }else{
          var storedReferrer = sessionStorage.getItem("referrerURL");
          HPE_source_page_url = storedReferrer;
          HPE_previous_page_url = referrer;
      }
      const cleanURL = (url) => "/" + new URL(url).pathname.replace(/^\\/+/, "").split("?")[0];
      
      function formatToTwoDecimals(CLS_discount) {
          return parseFloat(Number(CLS_discount).toFixed(2));
      }
      // Retrieve stored referrer
      
    // Spa Booking Event 
      \$(".spa_booking_btn").click(function(){
          var HPE_click_text = \$(this).text() || "Unknown Click";
          var HPE_page_type =  "Spa Landing Page";
          var HPE_home_page_section = \$(this).attr('data-section') || "Unknown Section";
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "book_appointment_click",
              'description': "Spa Booking button clicks tracking",
              'click_text': HPE_click_text,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': 'NA',
              'page_type': HPE_page_type,
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'login_status':login_status,
              'is_new_user': HPE_is_new_user,
              'spa_page_section': HPE_home_page_section
          });
      });
    //Spa Booking Event code ends
    
    // Home page events
    
      \$(".HomeGASection a").click(function(){
          var SBcount = \$(this).siblings().length + 1;
          var HPE_sequence = \$(this).parents('.HomeGASection').attr('data-sequence') || "Unknown";
          var HPE_sequence_inner = \$(this).index();
              HPE_sequence_inner = HPE_sequence_inner+1;
          var HPE_click_text = \$(this).find('.HomeGaTitle').text() || "Unknown Click";
          var HPE_total_element = SBcount;
          var HPE_destination_page_url = \$(this).attr('href') || "Unknown URL";
          var HPE_page_type =  "Home Page";
          var HPE_home_page_section = \$(this).parents('.HomeGASection').find('.cg-heading-container h3').text() || "Unknown Section";
          var HPE_product_brand = "NA";
          var HPE_product_name = "NA";
          var HPE_product_category = "NA";

          // Ensure dataLayer exists
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "homepage_section_clicked",
              'description': "Home Page Sections Tracking",
              'section_number':HPE_sequence,
              'section_type':'Grid', // Need to discuss
              'sequence': HPE_sequence_inner, // Need to discuss 
              'click_text': HPE_click_text,
              'total_element': HPE_total_element,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(HPE_destination_page_url),
              'page_type': HPE_page_type,
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'login_status':login_status,
              'is_new_user': HPE_is_new_user,
              'home_page_section': HPE_home_page_section, // Need to check 
              'product_brand': HPE_product_brand,
              'product_name': HPE_product_name,
              'product_category': HPE_product_category
          });
      //return false;
      });
      
      \$(".HomeGASection2 a, .topsliderSection a").click(function(){
          //var SBcount = \$(this).parent().siblings().length + 1;
          var SBcount = \$(this).parents('.swiper-slide').siblings().length + 1;
          var HPE_sequence = \$(this).parents('.HomeGASection2').attr('data-sequence') || "Unknown";
          var HPE_sequence_inner = \$(this).parents('.swiper-slide').index();
              HPE_sequence_inner = HPE_sequence_inner+1;
          var HPE_click_text = \$(this).find('.HomeGaTitle').text() || "Unknown Click";
          var HPE_total_element = SBcount;
          var HPE_destination_page_url = \$(this).attr('href') || "Unknown URL";
          var HPE_page_type =  "Home Page";
          var HPE_home_page_section = \$(this).parents('.HomeGASection2').find('.sw-heading-container h3, .cs-heading-container h3').text() || "Unknown Section";
          var HPE_product_brand = "NA";
          var HPE_product_name = "NA";
          var HPE_product_category = "NA";

          // Ensure dataLayer exists
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "homepage_section_clicked",
              'description': "Home Page Sections Tracking",
              'section_number':HPE_sequence,
              'section_type':'Carousel', // Need to discuss
              'sequence': HPE_sequence_inner, // Need to discuss 
              'click_text': HPE_click_text,
              'total_element': HPE_total_element,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(HPE_destination_page_url),
              'page_type': HPE_page_type,
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'login_status':login_status,
              'is_new_user': HPE_is_new_user,
              'home_page_section': HPE_home_page_section, // Need to check 
              'product_brand': HPE_product_brand,
              'product_name': HPE_product_name,
              'product_category': HPE_product_category
          });
      //return false;
      });
      
    // Home page events ends 

    
 // Mobile/Desktop Category Page events 
   
      //Category Tabs events
      \$('.mob_tab_top a').click(function(){
          var CTP_sequence = \$(this).index();
          CTP_sequence = CTP_sequence+1;
          var CTP_click_text = \$(this).text();
            var categorytabs_destination_page_url = \$(this).attr('href') || "Unknown URL";
        
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "category_header_interaction",
              'description': "category page tabs tracking",
              'sequence': CTP_sequence,
              'click_text': CTP_click_text,
              'total_element': 3,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(categorytabs_destination_page_url),  // Need to discuss this, this is a tab not url 
              'page_type': "Category Page",
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'is_new_user': HPE_is_new_user,
              'login_status':login_status
          });
        //return false;
      });
      
      // Category menu clicks 
       \$('.mob_smenu_col a, .ds_smenu_col a').click(function(){
          var CTP_sequence = \$(this).parent().index();
          CTP_sequence = CTP_sequence+1;
          var CTP_click_text = \$(this).find('p').text();
          var CTP_total_elements = \$(this).parent().siblings().length + 1;
          var CTP_menu_destinationURL = \$(this).attr('href');
        
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "category_shop_for_section",
              'description': "category page shop menu click tracking",
              'sequence': CTP_sequence,
              'click_text': CTP_click_text,
              'total_element': CTP_total_elements,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(CTP_menu_destinationURL),  // Need to discuss this, this is a tab not url 
              'page_type': "Category Page",
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'is_new_user': HPE_is_new_user,
              'collection_type': CTP_click_text, // Need to discuss this
              'login_status':login_status
          });
         //return false;
      }); 

      // Category Top Brands 
      \$('.mob_smenu_slider_inner a, .dssmenu_slider_inner a').click(function(){
       
          var CTP_sequence = \$(this).parent().index();
          CTP_sequence = CTP_sequence+1;
          var CTP_click_text = \$(this).find('p').text();
          var CTP_total_elements = \$(this).parent().siblings().length + 1;
          var CTP_menu_destinationURL = \$(this).attr('href');
        
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
              'event': "category_top_brands",
              'description': "category page brands tracking",
              'sequence': CTP_sequence,
              'click_text': "NA", // THis is part of image only 
              'total_element': CTP_total_elements,
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(CTP_menu_destinationURL),  // Need to discuss this, this is a tab not url 
              'page_type': CatePageType,
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'is_new_user': HPE_is_new_user,
              'login_status':login_status,
              'collection_type': removeHost(CTP_menu_destinationURL) // Need to discuss this -- Need to pass Dog Cat 
          });
         //return false;
      }); 
      

   // Product page events 
   
  // Product page events ends 

  // Collection page events 
    

    

  
  function fetchCartDetails() {
     setTimeout(function() {
          fetch('/cart.js')
            .then(response => response.json())
            .then(cart => {
              var cartItems = [];
              // Iterate over each cart item using \$.each
              console.log(cart);
              var cartTotalPrice = cart.total_price / 100;
              \$.each(cart.items, function(index, item) {
      
                var productName = item.product_title;
                var productCartId = item.product_id;
                var productQuantity = item.quantity;
                var productVendor = item.vendor;
                var productType = item.product_type;
                //var selectedVariant = item.variant_title;
                if(item.variant_title == null){
                  var selectedVariant = "Default Title";
                }else{
                  var selectedVariant = item.variant_title;
                }
                var productPrice = item.price / 100;
                
                var product = {
                'item_id': productCartId,
                'item_name': productName,
                'in_stock': "YES",
                'affiliation': "NA", // Need to discuss
                'coupon': "NA", // Need to discuss
                'discount': 0, // Need to discuss
                'index': index+1,
                'item_brand': productVendor,
                'item_category': productType,
                'item_category2': "NA",
                'item_category3': "NA",
                'item_category4': "NA",
                'item_category5': "NA",
                'item_list_id': "NA", // Need to discuss
                'item_list_name': "NA", // Need to discuss 
                'item_variant': selectedVariant,
                'location_id': "NA", // Need to discuss
                'price': productPrice,
                'quantity':productQuantity
                 
                };
                cartItems.push(product);
              });
              
              // GA event code 
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 
                  'event': "view_cart",
                  'description': "view_cart event",
                  'previous_page_url': removeHost(HPE_previous_page_url),
                  'source_page_url': HPE_source_page_url,
                  'destination_page_url': removeHost(PageCurrentUrl), // Need to discuss
                  'page_type': "Cart Page",
                  'platform': HPE_platform,
                  'user_id': HPE_user_id,
                  'customer_type': HPE_customer_type,
                  'is_new_user': HPE_is_new_user,
                  'login_status': login_status,
                  'is_reorder':'NA', // Need to discuss
                  'type_of_reorder':'NA', // Need to discuss
                  'contribution_amt':'NA', // Need to discuss
                  'click_text':'NA',
                   'ecommerce': {
                      'currency':"INR",
                      'value':cartTotalPrice, // Need to discuss
                        'items': cartItems
                   }
              }); 
              //GA event code ends
              
            });
       }, 1500);
   }

  function fetchProductDetails(productHandle, productPrice, productCid, productCtitle, productQty, productVariant, eventPageType, CLSE_comparePriceFinal) {
     
   \$.ajax({
        url: '/products/' + productHandle + '.js',
        method: 'GET',
        dataType: 'json',
        success: function(productData) {
          
          function formatToTwoDecimals(CLS_discount) {
              return parseFloat(Number(CLS_discount).toFixed(2));
          } 
          if (CLSE_comparePriceFinal > productPrice ){
            var PDP_eventDiscount = CLSE_comparePriceFinal - productPrice;
          }else{
            var PDP_eventDiscount = 0;
          }
          //GA event 
           window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ 
              'event': "add_to_cart",
              'description': "add_to_cart event",
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': productData.url, // Need to discuss
              'page_type': eventPageType,
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'is_new_user': HPE_is_new_user,
              'login_status':login_status,
              'click_text':'Add',
              'atc_type':"Primary",
               'ecommerce': {
                  'currency':"INR",
                  'value':formatToTwoDecimals(productPrice), // Need to discuss ???
                    'items': [
                      {
                        'item_id': productData.id,
                        'item_name': productData.title,
                        'in_stock': "YES",
                        'affiliation': "HPC", // Need to discuss
                        'coupon': "NA", // Need to discuss
                        'discount': formatToTwoDecimals(PDP_eventDiscount), // Need to discuss
                        'index': 1,
                        'item_brand': productData.vendor,
                        'item_category': productData.type,
                        'item_category2': "NA",
                        'item_category3': "NA",
                        'item_category4': "NA",
                        'item_category5': "NA",
                        'item_list_id': productCid, // Need to discuss ??
                        'item_list_name': productCtitle, // Need to discuss ??
                        'item_variant': productVariant,
                        'location_id': "NA", // Need to discuss
                        'price': formatToTwoDecimals(productPrice),
                        'quantity':productQty
                      }
                    ]
               }
          });
          fetchCartDetails();
          // GA event ends 
        }
    })    
  } 

  //fetchProductDetails('hpc-cozy-snuggles-puffer-fur-dog-jacket-navy-blue');

  \$(document).on("submit",".product-grid .CLS_NewATCWidget product-form form", function(){
   
    var CLSE_price = \$(this).parents('.CLS_NewATCWidget').find('.hw_productPrice').text();
    var CLSE_finalPrice =  parseFloat(CLSE_price.replace(/[^\\d.]/g, ''));

    if (\$(this).parents('.CLS_NewATCWidget').find('.hw_compare_price').length){
      var CLSE_comparePrice = \$(this).parents('.CLS_NewATCWidget').find('.hw_compare_price').text();
      var CLSE_comparePriceFinal = parseFloat(CLSE_comparePrice.replace(/[^\\d.]/g, ''));
    }else{
      var CLSE_comparePriceFinal = CLSE_finalPrice;
    }
    
    var CLSE_collectionHandle = \$(this).find('.CLS_GAdata').attr('data-chandle');
    var CLSE_collectionId = \$(this).find('.CLS_GAdata').attr('data-cid');
    var CLSE_collectionTitle = \$(this).find('.CLS_GAdata').attr('data-ctitle');
    var CLSE_options = \$(this).find('.CLS_GAdata').attr('data-coptions');
    var CLSE_qty = \$(this).find('.CLS_GAdata').attr('data-cqty');

    if(CLSE_options == 2){
      var Event_selectedValues = [];
          // Find all checked radio buttons inside 'variant-radios' and get their values
          \$(this).parents('.CLS_NewATCWidget').find(".CLS_optionsItems button.activeBox").each(function() {
              Event_selectedValues.push(\$(this).attr('data-variant-text'));
          });
          // Convert array to string
          var EventselectedValuesString = Event_selectedValues.join(", ");
    }else{
          var EventselectedValuesString = "Default Title";
    }

    fetchProductDetails(CLSE_collectionHandle, CLSE_finalPrice, CLSE_collectionId, CLSE_collectionTitle, CLSE_qty, EventselectedValuesString, 'Collection', CLSE_comparePriceFinal);
    
  })

   // add to cart event on CLS bottom sheet 
  \$(document).on("submit","#product-popup product-form form", function(){
   
    var CLSE_price = \$(this).parents('.popup-content').find('#popup-price').attr('date-popprice');
    var CLSE_finalPrice =  parseFloat(CLSE_price.replace(/[^\\d.]/g, ''));

    if (\$(this).parents('.popup-content').find('.compare-price').length){
      var CLSE_comparePrice = \$(this).parents('.popup-content').find('.compare-price').text();
      var CLSE_comparePriceFinal = parseFloat(CLSE_comparePrice.replace(/[^\\d.]/g, ''));
    }else{
      var CLSE_comparePriceFinal = CLSE_finalPrice;
    }
    
    var CLSE_collectionHandle = \$(this).find('.CLS_GAdata').attr('data-chandle');
    var CLSE_collectionId = \$(this).find('.CLS_GAdata').attr('data-cid');
    var CLSE_collectionTitle = \$(this).find('.CLS_GAdata').attr('data-ctitle');
    var CLSE_options = \$(this).find('.CLS_GAdata').attr('data-coptions');
    var CLSE_qty = \$(this).find('.CLS_GAdata').attr('data-cqty');

    if(CLSE_options >= 1){
      var Event_selectedValues = [];
          // Find all checked radio buttons inside 'variant-radios' and get their values
          \$(this).parents('.popup-content').find(".popvarient .pop_variant input:checked").each(function() {
              Event_selectedValues.push(\$(this).attr('value'));
          });
          // Convert array to string
          var EventselectedValuesString = Event_selectedValues.join(", ");
    }else{
          var EventselectedValuesString = "Default Title";
    }
   
    fetchProductDetails(CLSE_collectionHandle, CLSE_finalPrice, CLSE_collectionId, CLSE_collectionTitle, CLSE_qty, EventselectedValuesString, 'Collection', CLSE_comparePriceFinal);
    
  })

  // Ends 

  \$(document).on('click', '.h_cart, .cart_img_icon', function(){
    fetchCartDetails();
  })

  function beginCheckoutEvent() {
          fetch('/cart.js')
            .then(response => response.json())
            .then(cart => {
              var cartItems = [];
              // Iterate over each cart item using \$.each
              var cartTotalPrice = cart.total_price / 100;
              \$.each(cart.items, function(index, item) {
      
                var productName = item.product_title;
                var productCartId = item.product_id;
                var productQuantity = item.quantity;
                var productVendor = item.vendor;
                var productType = item.product_type;
                //var selectedVariant = item.variant_title;
                var productPrice = item.price / 100;
                if(item.variant_title == null){
                  var selectedVariant = "Default Title";
                }else{
                  var selectedVariant = item.variant_title;
                }
                
                var product = {
                'item_id': productCartId,
                'item_name': productName,
                'in_stock': "YES",
                'affiliation': "NA", // Need to discuss
                'coupon': "NA", // Need to discuss
                'discount': 0, // Need to discuss
                'index': index+1, // ??
                'item_brand': productVendor,
                'item_category': productType,
                'item_category2': "NA",
                'item_category3': "NA",
                'item_category4': "NA",
                'item_category5': "NA",
                'item_list_id': "NA", // Need to discuss
                'item_list_name': "NA", // Need to discuss 
                'item_variant': selectedVariant,
                'location_id': "NA", // Need to discuss
                'price': productPrice,
                'quantity':productQuantity
                 
                };
                cartItems.push(product);
              });
              
              // GA event code 
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 
                  'event': "begin_checkout",
                  'description': "begin checkout button clicks tracking",
                  'previous_page_url': removeHost(HPE_previous_page_url),
                  'source_page_url': HPE_source_page_url,
                  'destination_page_url': "/checkout", // Need to discuss
                  'page_type': "Cart Page", // Need to discuss(not in list)
                  'platform': HPE_platform, // Not in event parameter ??
                  'user_id': HPE_user_id,
                  'customer_type': HPE_customer_type,
                  'is_new_user': HPE_is_new_user,
                  'login_status': login_status,
                  'click_text':'checkout',
                  'hashed_phone':hashed_phone, //Need to discuss sha-56
                   'ecommerce': {
                      'currency':"INR",
                      'value':cartTotalPrice, // Need to discuss
                      'coupon':"", //Need to discuss
                        'items': cartItems
                   }
              }); 
              //GA event code ends
            });
   }

  \$(document).on('click', '#CartDrawer-Checkout, .cart__checkout-button', function(event){
    beginCheckoutEvent();
  })

  //remove from cart 
  \$(document).on('click', 'cart-remove-button button', function(){
    var CRI_title = \$(this).attr('data-ptitle');
    var CRI_qty = \$(this).attr('data-pQty');
    var CRI_id = \$(this).attr('data-pid');
    var CRI_vendor = \$(this).attr('data-pvendor');
    var CRI_type = \$(this).attr('data-ptype');
    var CRI_last = \$(this).attr('data-last');
    var CRI_price = \$(this).attr('data-price');
    var CRI_priceFinal =  parseFloat(CRI_price.replace(/[^\\d.]/g, ''));
    var CRI_index = \$(this).attr('data-pindex');
    var CRI_totalPrice = \$('.cart-drawer__footer .totals__subtotal-value').text();
    var CRI_totalPriceFinal =  parseFloat(CRI_totalPrice.replace(/[^\\d.]/g, ''));
    var CRI_variant = \$(this).attr('data-variant');

     window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 
                  'event': "remove_from_cart",
                  'description': "remove from cart event",
                  'previous_page_url': removeHost(HPE_previous_page_url),
                  'source_page_url': HPE_source_page_url,
                  'destination_page_url': removeHost(PageCurrentUrl), // Need to discuss
                  'page_type': "Cart Page",
                  'platform': HPE_platform,
                  'user_id': HPE_user_id,
                  'customer_type': HPE_customer_type,
                  'is_new_user': HPE_is_new_user,
                  'login_status': login_status,
                  'click_text':'Remove icon',
                  'hashed_phone':hashed_phone,
                  'is_last_in_cart':CRI_last,
                   'ecommerce': {
                      'currency':"INR",
                      'value':CRI_priceFinal*CRI_qty,
                      'coupon':"NA", //Need to discuss
                      'payment_type':"NA",
                        'items': [
                          {
                            'item_id': CRI_id,
                            'item_name': CRI_title,
                            'in_stock': "YES",
                            'affiliation': "NA", 
                            'coupon': "NA",
                            'discount': 0,
                            'index': CRI_index,
                            'item_brand': CRI_vendor,
                            'item_category': CRI_type,
                            'item_category2': "NA",
                            'item_category3': "NA",
                            'item_category4': "NA",
                            'item_category5': "NA",
                            'item_list_id': "NA", 
                            'item_list_name': "NA",
                            'item_variant': CRI_variant,
                            'location_id': "NA", 
                            'price': CRI_priceFinal,
                            'quantity':CRI_qty
                           
                          }
                        ]
                   }
              }); 
    
  })

  // Remove form cart 2 
  \$(document).on('click', '.quantity__button[name="minus"]', function(){
    var GAremove_item = \$(this).parents('.sdp_cartListItem').find('cart-remove-button button');
     var CRI_title = GAremove_item.attr('data-ptitle');
    var CRI_qty = GAremove_item.attr('data-pQty');
    var CRI_id = GAremove_item.attr('data-pid');
    var CRI_vendor = GAremove_item.attr('data-pvendor');
    var CRI_type = GAremove_item.attr('data-ptype');
    var CRI_last = GAremove_item.attr('data-last');
    var CRI_price = GAremove_item.attr('data-price');
    var CRI_priceFinal =  parseFloat(CRI_price.replace(/[^\\d.]/g, ''));
    var CRI_index = GAremove_item.attr('data-pindex');
    var CRI_totalPrice = \$('.cart-drawer__footer .totals__subtotal-value').text();
    var CRI_totalPriceFinal =  parseFloat(CRI_totalPrice.replace(/[^\\d.]/g, ''));
    var CRI_variant = GAremove_item.attr('data-variant');

     window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 
                  'event': "remove_from_cart",
                  'description': "remove from cart event on minus button click",
                  'previous_page_url': removeHost(HPE_previous_page_url),
                  'source_page_url': HPE_source_page_url,
                  'destination_page_url': removeHost(PageCurrentUrl), // Need to discuss
                  'page_type': "Cart Page",
                  'platform': HPE_platform,
                  'user_id': HPE_user_id,
                  'customer_type': HPE_customer_type,
                  'is_new_user': HPE_is_new_user,
                  'login_status': login_status,
                  'click_text':'Remove icon',
                  'hashed_phone':hashed_phone,
                  'is_last_in_cart':CRI_last,
                   'ecommerce': {
                      'currency':"INR",
                      'value':formatToTwoDecimals(CRI_priceFinal),
                      'coupon':"NA", //Need to discuss
                      'payment_type':"NA",
                        'items': [
                          {
                            'item_id': CRI_id,
                            'item_name': CRI_title,
                            'in_stock': "YES",
                            'affiliation': "NA", 
                            'coupon': "NA",
                            'discount': 0,
                            'index': CRI_index,
                            'item_brand': CRI_vendor,
                            'item_category': CRI_type,
                            'item_category2': "NA",
                            'item_category3': "NA",
                            'item_category4': "NA",
                            'item_category5': "NA",
                            'item_list_id': "NA", 
                            'item_list_name': "NA",
                            'item_variant': CRI_variant,
                            'location_id': "NA", 
                            'price': formatToTwoDecimals(CRI_priceFinal),
                            'quantity':"1"
                           
                          }
                        ]
                   }
              }); 
    
  })
  // removwe from cart 2 ends 

  // add to cart 2 (cart plus button)
  \$(document).on('click', '.quantity__button[name="plus"]', function(){
    var GAremove_item = \$(this).parents('.sdp_cartListItem').find('cart-remove-button button');
    var CRI_title = GAremove_item.attr('data-ptitle');
    var CRI_id = GAremove_item.attr('data-pid');
    var CRI_vendor = GAremove_item.attr('data-pvendor');
    var CRI_type = GAremove_item.attr('data-ptype');
    var CRI_price = GAremove_item.attr('data-price');
    var CRI_priceFinal =  parseFloat(CRI_price.replace(/[^\\d.]/g, ''));
    var CRI_variant = GAremove_item.attr('data-variant');
      window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ 
              'event': "add_to_cart",
              'description': "Product add_to_cart event",
              'previous_page_url': removeHost(HPE_previous_page_url),
              'source_page_url': HPE_source_page_url,
              'destination_page_url': removeHost(PageCurrentUrl), // Need to discuss
              'page_type': "Cart Page",
              'platform': HPE_platform,
              'user_id': HPE_user_id,
              'customer_type': HPE_customer_type,
              'is_new_user': HPE_is_new_user,
              'login_status':login_status,
              'click_text':'Add', // we need to pass text herer 
              'atc_type':'Secondary', // need to check 
               'ecommerce': {
                  'currency':"INR",
                  'value':formatToTwoDecimals(CRI_priceFinal), // Need to discuss
                    'items': [
                      {
                        'item_id': CRI_id,
                        'item_name': CRI_title,
                        'in_stock': "YES",
                        'affiliation': "HPC", // Need to discuss
                        'coupon': "NA", // Need to discuss
                        'discount': 0, // Need to discuss
                        'index': 1,
                        'item_brand': CRI_vendor,
                        'item_category': CRI_type,
                        'item_category2': "NA",
                        'item_category3': "NA",
                        'item_category4': "NA",
                        'item_category5': "NA",
                        'item_list_id': "NA", // Need to discuss
                        'item_list_name': "NA", // Need to discuss 
                        'item_variant': CRI_variant,
                        'location_id': "NA", // Need to discuss
                        'price': formatToTwoDecimals(CRI_priceFinal),
                        'quantity':1 // Need to discuss 
                      }
                    ]
               }
          });
  })
  // add to cart 2 ends 

  \$(document).on('click', '#storeselect', function(){ // This is under testing
    var SLT_text = \$(this).attr('placeholder');
    var SLT_location = "No"
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(function(position) {
          SLT_location = "Yes";
        });
    }else{
        SLT_location = "No";
    }
     window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
          'event': "store_locator_interaction",
          'description': "store locator interaction Tracking",
          'click_text': SLT_text,
          'page_type': "Store Locator",
          'platform': HPE_platform,
          'user_id': HPE_user_id,
          'customer_type': HPE_customer_type,
          'is_new_user': HPE_is_new_user,
          'login_status': login_status,
          'location_enabled':SLT_location
      });
  }) // this is under testing 

  \$(document).on('click', '.hhub_store_address', function(){ // This is under testing
    var SLT_text = \$('.hhub_store_address h2').text();
    var SLT_location = "No"
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(function(position) {
          SLT_location = "Yes";
        });
    }else{
        SLT_location = "No";
    }
     window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
          'event': "store_locator_interaction",
          'description': "store locator interaction Tracking",
          'click_text': SLT_text,
          'page_type': "House Of HPC page",
          'platform': HPE_platform,
          'user_id': HPE_user_id,
          'customer_type': HPE_customer_type,
          'is_new_user': HPE_is_new_user,
          'login_status': login_status,
          'location_enabled':SLT_location
      });
  })
    

  }) // document ends
</script><script>
    \$(document).on('click', '.sdp_cartListItemInfoRight button', function(){
     setTimeout(function () {
       CartDrawerSwiper();
      },2000) 
    });
 CartDrawerSwiper();
        function CartDrawerSwiper(){
           var swiper = new Swiper(".cartd_swiper .swiper", {
        slidesPerView: 'auto',
        spaceBetween: 0,
        navigation: {
      nextEl: '.cartd_swiper .swiper-button-next',
      prevEl: '.cartd_swiper .swiper-button-prev',
    },
    })
        }
  
    </script><script>
  function updateCartCountWeb() {
    setTimeout(function () {
        \$.getJSON('/cart.js', function(cart) {
            //\$('#cart-count').text(cart.item_count); // Update cart count
          console.log(cart.item_count);
          if(cart.item_count > '0'){
            \$(".cart-count-bubble span").not('.h_header_outer .cart-count-bubble span').text(cart.item_count);
          }
          else{
             \$(".cart-count-bubble span").not('.h_header_outer .cart-count-bubble span').text('');
          }
        });
    }, 1800);
  }

  \$(document).on('submit', 'product-form form', function(){
    updateCartCountWeb()
  })
   \$(document).on('click', '.cart-items .quantity__button, cart-remove-button button', function(){
    updateCartCountWeb()
  })
  
</script><script src="//headsupfortails.com/cdn/shop/t/937/assets/query-collection-mapping-data.js?v=135293436793540769021782735767" defer=""></script><script>

/* ======================== All wishlist code ==================*/

function getWishlistStorageKey() {
  if (!window.customerId) return null;
  return \`hpc_wishlist_ids_\${window.customerId}\`;
}

function loadWishlistProductIds(callback) {
  if (!window.customerId || !window.customerPhone) {
    callback && callback([]);
    return;
  }

  const STORAGE_KEY = getWishlistStorageKey();
  if (!STORAGE_KEY) {
    callback && callback([]);
    return;
  }

  const cached = sessionStorage.getItem(STORAGE_KEY);
  if (cached) {
    const ids = JSON.parse(cached);
    window.wishlistProductIds = ids;
    callback && callback(ids);
    return;
  }

  \$.ajax({
    url: \`https://api.headsupfortails.com/v1/cart/wishlist?mobile=\${window.customerPhone}&page=1&limit=100\`,
    method: "GET",
    headers: {
      "hpc-api-access-token":
        "sqe24re913hf3r423y0933wexweufnw753903h649fdjv34vqaonc950wr9vn3cmm9056odjwtue3u6i3i64qa2"
    }
  })
    .done(function (response) {
      const products = response?.data?.wishlist_products || [];

      const ids = products.map(item =>
        item.node.id.split('/').pop()
      );

      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      window.wishlistProductIds = ids;

      callback && callback(ids);
    })
    .fail(function () {
      callback && callback([]);
    });
}

function updateWishlistSession(productId, action) {
  const STORAGE_KEY = getWishlistStorageKey();
  if (!STORAGE_KEY) return [];

  productId = productId.toString();

  let wishlist = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || [];

  if (action === 'add' && !wishlist.includes(productId)) {
    wishlist.push(productId);
  }

  if (action === 'remove') {
    wishlist = wishlist.filter(id => id !== productId);
  }

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
  window.wishlistProductIds = wishlist;

  return wishlist;
}

function updateWishlistUI(context) {
  const wishlistIds = window.wishlistProductIds || [];
  //console.log("IDs", wishlistIds);
  const \$scope = context ? \$(context) : \$(document);

  //\$scope.find('.grid__item .PLP_wislist').each(function () {
    \$scope.find('.PLP_wislist').each(function () {
    const \$btn = \$(this);
    const productId = \$btn.data('plp-wislist')?.toString();

    if (!productId) return;

    if (wishlistIds.includes(productId)) {
      \$btn.addClass('is-wishlisted');
    } else {
      \$btn.removeClass('is-wishlisted');
    }
  });
}

function toggleCollectionWishlist(productId, toAdd, \$btn) {
  if (!window.customerId || !window.customerPhone) return;

  \$btn.addClass('is-loading');

  \$.ajax({
    url: "https://api.headsupfortails.com/v1/cart/wishlist",
    method: "POST",
    headers: {
      "hpc-api-access-token":
        "sqe24re913hf3r423y0933wexweufnw753903h649fdjv34vqaonc950wr9vn3cmm9056odjwtue3u6i3i64qa2",
      "Content-Type": "application/json"
    },
    data: JSON.stringify({
      product_id: productId,
      mobile: window.customerPhone,
      countryCode: "91",
      to_add: toAdd
    })
  })
    .done(function (response) {
      if (response?.code !== 200) return;

      updateWishlistSession(productId, toAdd ? 'add' : 'remove');

      if (toAdd) {
        \$btn.addClass('is-wishlisted');
      } else {
        \$btn.removeClass('is-wishlisted');
      }
    })
    .always(function () {
      \$btn.removeClass('is-loading');
    });
}

document.addEventListener('DOMContentLoaded', function () {
  loadWishlistProductIds(function () {
    processVisibleProducts(true);
          const pageKey = "filter_EXPR_DTL_" + window.location.pathname;
          if (sessionStorage.getItem(pageKey) === "active") {
            setTimeout(function () {
              if (\$('.DTLExtress_Active').length > 0) {
                  \$('li.grid__item').not('.DTLExtress_Active').addClass('dtl_fast_hide');
                  \$('.filter_EXPR_DTL').addClass('active');
              }else{
                  \$('li.grid__item').removeClass('dtl_fast_hide');
                  \$('.filter_EXPR_DTL').removeClass('active');
              }
            }, 1500);
          }
  });
});



\$(document).on('click', '.PLP_wislist.is-logged-in', function () {
  const \$btn = \$(this);
  const productId = \$btn.data('plp-wislist')?.toString();
  if (!productId) return;

  const isWishlisted = \$btn.hasClass('is-wishlisted');
  toggleCollectionWishlist(productId, !isWishlisted, \$btn);
});


/*========================== Wishlist code ends ================= */
</script><script>
\$(document).on('click', "#sandyCheckout", function(){
  validateCartBeforeCheckout();
})

/* cart new code */
function validateCartBeforeCheckout() {
    var pincode = sessionStorage.getItem("DTL_pin");
    if (!pincode) {
        alert("Please enter your pincode before proceeding to checkout.");
        return;
    }

    // ✅ Collect only pharmacy items directly from DOM
    const pharmacyItems = [];
    document.querySelectorAll(".sdp_cartListOuter .sdp_cartListItem.item_pharmacy")
        .forEach(el => {
            const variantId = el.getAttribute("data-ph-varaintid");
            const qty = parseInt(el.getAttribute("data-ph-qty"), 10);
            const title = el.querySelector(".sdp_cartItemName")?.innerText.trim() || "Pharmacy Product";

            if (variantId && qty > 0) {
                pharmacyItems.push({
                    title: title,
                    variantId: variantId,
                    quantity: qty
                });
            }
        });

    if (pharmacyItems.length === 0) {
        // ✅ No pharmacy items → go straight to checkout
        window.location.href = "/checkout";
        return;
    }

    // ✅ Collect variant IDs for API
    const variantIds = pharmacyItems.map(item => String(item.variantId));

    const settings = {
        url: "https://api.headsupfortails.com/v1/shopify/pharmacyInventory",
        method: "POST",
        timeout: 0,
        headers: {
            "hpc-api-access-token": "sqe24re913hf3r423y0933wexweufnw753903h649fdjv34vqaonc950wr9vn3cmm9056odjwtue3u6i3i64qa2",
            "Content-Type": "application/json"
        },
        data: JSON.stringify({
            variants: variantIds,
            pincode: pincode
        }),
    };

    \$.ajax(settings).done(function (response) {
        const inventoryList = response.data.inventory || [];
        let issues = [];

        pharmacyItems.forEach(item => {
            const matchedInventory = inventoryList.find(v => v.variantId.toString() === item.variantId.toString());

            if (!matchedInventory || !matchedInventory.available || matchedInventory.inventory < 1) {
                issues.push({
                    title: item.title,
                    variantId: item.variantId,
                    reason: "Not available for this pincode",
                    reasonClass: "reason-unavailable",
                    availableQty: 0,
                    cartQty: item.quantity
                });
            } else if (item.quantity > matchedInventory.inventory) {
                issues.push({
                    title: item.title,
                    variantId: item.variantId,
                    reason: "Limited stock for this pincode",
                    reasonClass: "reason-limited",
                    availableQty: matchedInventory.inventory,
                    cartQty: item.quantity
                });
            }
        });

        if (issues.length > 0) {
            showValidationPopup(issues);
        } else {
            window.location.href = "/checkout";
        }
    }).fail(function (jqXHR, textStatus, errorThrown) {
        alert("There was an error validating inventory. Please try again.");
        console.error("Inventory API Error:", textStatus, errorThrown);
    });
}

function showValidationPopup(issues) {
    // Build content for .CIP_content
    const contentHtml = issues.map(item => \`
        <div class="CIP_product" data-variant-id="\${item.variantId}">
            <strong>\${item.title}</strong>
            <p class="\${item.reasonClass}"><em>\${item.reason}</em></p>
            <p>Available Qty: \${item.availableQty}</p>
            <p>In Cart: \${item.cartQty}</p>
        </div>
    \`).join('');

    // Update content section
    \$('.CIP_content').html(contentHtml);

    // Show popup and overlay
    \$('.ptx_overlay').show();
    \$('.CIP_cart-inventory-popup').addClass('CIP_cart-inventory-popup-active');

    // Remove & Proceed button handler
    \$('.CIP_remove-btn').off('click').on('click', function () {
        const updates = {};
        issues.forEach(item => {
            updates[item.variantId] = item.availableQty === 0 ? 0 : item.availableQty;
        });

        fetch('/cart/update.js', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ updates })
        })
        .then(res => res.json())
        .then(() => {
            window.location.href = "/checkout";
        })
        .catch(error => {
            alert("Error updating cart. Try again.");
            console.error(error);
        });
    });

    // Close button and overlay click
    \$('.CIP_back-btn, .ptx_overlay').off('click').on('click', function () {
        \$('.CIP_cart-inventory-popup').hide();
        \$('.CIP_cart-inventory-popup').removeClass('CIP_cart-inventory-popup-active');
        \$('.ptx_overlay').hide();
    });
}

\$(document).on('click', '#cart-upload-btn', function(){
  \$('#cart-upload-file').click();
})

// 2. When a file is selected, handle the upload and cart update

// Open file picker when button clicked
\$(document).on('click', '.cart-upload-btn', function () {
  // reset file input first so it always triggers \`change\`
  //\$('#cart-upload-file').val('');
  \$('#cart-upload-file').click();
});

// Handle file upload
\$(document).on('change', '#cart-upload-file', function () {
  const file = this.files[0];
  if (!file) return;

  const \$msg = \$('.cart_pre_post_msg');
  const \$preview = \$('.cart-file-preview');

  // ✅ Always pull values fresh from the button
  const \$btn = \$('.cart-upload-btn');
  const lineKey = \$btn.attr('data-pre-varaint-id'); 
  const quantity = \$btn.attr('data-pre-qty');

  function showMessage(text, reset = true, delay = 2500) {
    \$msg.html(text).show();
    setTimeout(() => {
      \$msg.hide().html('Uploading...');
      if (reset) \$('#cart-upload-file').val('');
    }, delay);
  }

  \$msg.html('Uploading...').show();

  // ✅ Upload file to external API (S3 uploader)
  const form = new FormData();
  form.append("folder_name", "website");
  form.append("file", file, file.name);

    \$.ajax({
      url: "https://api.headsupfortails.com/v1/spaImage/s3-upload",
      method: "POST",
      timeout: 0,
      headers: {
        "hpc-api-access-token": "sqe24re913hf3r423y0933wexweufnw753903h649fdjv34vqaonc950wr9vn3cmm9056odjwtue3u6i3i64qa2"
      },
      processData: false,
      contentType: false,
      data: form
    })
    .done(function (response) {
      let fileUrl;
      try {
        const json = typeof response === 'string' ? JSON.parse(response) : response;
        fileUrl = json.data && Array.isArray(json.data) ? json.data[0] : null;
      } catch {
        return showMessage('File upload failed: Invalid response');
      }

      if (!fileUrl) {
        return showMessage('File upload failed: No URL returned');
      }

    // ✅ Update Shopify cart item
    \$.ajax({
      url: '/cart/change.js',
      method: 'POST',
      contentType: 'application/json',
      dataType: 'json',
      data: JSON.stringify({
        id: lineKey,  // directly from button
        quantity: parseInt(quantity, 10),
        properties: {
          'Upload Prescription': fileUrl
        }
      }),
      beforeSend: function () {
        //console.log("🟢 Sending cart update...");
        //console.log("➡️ lineKey:", lineKey, " | type:", typeof lineKey);
        //console.log("➡️ quantity:", quantity, " | parsed:", parseInt(quantity, 10), " | type:", typeof quantity);
      },
      success: function (response) {
        //console.log("✅ Cart update success:", response);
        showMessage('Prescription uploaded.', true, 4500);
        \$btn.text('Replace Prescription');

        // ✅ Show preview link only after success
        \$preview.html(\`Preview Link: <a href="\${fileUrl}" target="_blank">\${file.name}</a>\`);
      },
      error: function (xhr, status, error) {
        console.error("❌ Cart update failed");
        console.error("Status:", status);
        console.error("Error:", error);
        console.error("Response Text:", xhr.responseText);
        showMessage('Error, try after sometime', false);
      }
    });
  })
  .fail(function () {
    showMessage('File upload failed: Network or server error');
  });
});







</script><script>
  window.customerId = null;
  window.customerPhone = null;
</script><div class="NLW-overlay" id="NLW-overlay">&nbsp;</div><div class="NLW-sheet" id="NLW-sheet">
  <button class="NLW-sheet-close" id="NLW-sheet-close"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Group_1410089562_2.svg?v=1767612123"></button>

  <h2 class="NLW-sheet-title">
    Check Delivery Availability<br>in Your Area
  </h2>

  <p class="NLW-sheet-subtitle">
    Check delivery availability and estimated<br> delivery details for your location.
  </p>

  <input type="tel" maxlength="6" class="NLW-sheet-input" id="NLW-pincode-input" placeholder="Enter Pincode">

  <button class="NLW-sheet-btn" id="NLW-update-pin">
    Update Pincode
  </button>
</div><script>
  (function () {
    var pinEl = document.getElementById('NLW-pin-code');
    //if (!pinEl) return;
    var storedPin = window.sessionStorage.getItem('DTL_pin');

    if (storedPin && storedPin.trim() !== '') {
      pinEl.textContent = storedPin;
    } else {
      pinEl.textContent = 'Update Pincode';
    }
  })();
</script><script>
(function () {
  var NLW_changeBtn = document.querySelector('.NLW-pin-change');
  var NLW_overlay = document.getElementById('NLW-overlay');
  var NLW_sheet = document.getElementById('NLW-sheet');
  var NLW_closeBtn = document.getElementById('NLW-sheet-close');
  var NLW_updateBtn = document.getElementById('NLW-update-pin');
  var NLW_input = document.getElementById('NLW-pincode-input');
  var NLW_pinText = document.getElementById('NLW-pin-code');
  var NLW_defaultBtnText = 'Update Pincode';
  var NLW_closeBtn = document.getElementById('NLW-sheet-close');

  function NLW_openSheet() {
    var NLW_storedPin = sessionStorage.getItem('DTL_pin');
    NLW_input.value = NLW_storedPin ? NLW_storedPin : '';
    NLW_overlay.classList.add('NLW-active');
    NLW_sheet.classList.add('NLW-active');
    NLW_closeBtn.style.display = 'block';
  }

  function NLW_closeSheet() {
    NLW_overlay.classList.remove('NLW-active');
    NLW_sheet.classList.remove('NLW-active');
    NLW_closeBtn.style.display = 'none';
  }

  if (NLW_changeBtn) {
    NLW_changeBtn.addEventListener('click', NLW_openSheet);
  }

  NLW_overlay.addEventListener('click', NLW_closeSheet);
  NLW_closeBtn.addEventListener('click', NLW_closeSheet);

  NLW_updateBtn.addEventListener('click', function () {
    var NLW_newPin = NLW_input.value.trim();
    var NLW_pinRegex = /^[0-9]{6}\$/;

    if (!NLW_pinRegex.test(NLW_newPin)) {
      NLW_updateBtn.textContent = 'Enter Valid Pincode';
      return;
    }

    sessionStorage.setItem('DTL_pin', NLW_newPin);

    if (NLW_pinText) {
      NLW_pinText.textContent = NLW_newPin;
    }

    NLW_updateBtn.textContent = 'Pincode Updated';
    setTimeout(function() {
        location.reload();// new code 
    }, 500);

    /*setTimeout(function () {
      NLW_updateBtn.textContent = NLW_defaultBtnText;
      NLW_closeSheet();
    }, 2000);*/

  });
})();
</script><script>
(function (\$) {

  function isVisible(el) {
    return el.offsetWidth || el.offsetHeight;
  }

  function init() {

    var \$wrapper = \$('.Mobi_Brands_Menu_New');

    if (!\$wrapper.length) return;

    // Find jump links inside master class
    var \$links = \$wrapper.find('a[data-jump-to]').filter(function () {
      return isVisible(this);
    });

    // Find brand list
    var \$box = \$wrapper.find('.brand-text').filter(function () {
      return isVisible(this);
    }).first();

    if (!\$links.length || !\$box.length) return;

    var \$items = \$box.find('li[data-letter]');

    \$links.off('click.brandScroll').on('click.brandScroll', function (e) {

      e.preventDefault();

      var target = \$(this).data('jump-to');

      \$items.each(function () {

        if (\$(this).data('letter') == target) {

          this.scrollIntoView({
            behavior: 'smooth'
          });

          return false; // break loop
        }

      });

    });

    return true;
  }

  var timer = setInterval(function () {

    if (init()) {
      clearInterval(timer);
    }

  }, 300);

})(jQuery);

\$(document).on('click', '.brand-alpha-index [data-jump-to]', function () {
    var letter = \$(this).attr('data-jump-to');

   var \$desktopContainer = \$('.brand-alpha-scroll');
    var \$desktopTarget = \$('.brand-alpha-scroll').find('[data-letter="' + letter + '"]').first();
   // var \$desktopTarget = \$desktopContainer.find('[data-letter="' + letter + '"]').first();

    if (\$desktopTarget.length) {
      \$desktopContainer.animate({
        scrollTop:
          \$desktopTarget.position().top + \$desktopContainer.scrollTop()
      }, 300);
    }
  });

</script><script type="text/javascript" src="//headsupfortails.com/cdn/shop/t/937/assets/wizzyCustom.js?v=6137884961197231971782735767" defer=""></script><script type="text/javascript" src="//headsupfortails.com/cdn/shop/t/937/assets/product-form.js?v=146440766668427900171782735767" defer=""></script><script type="text/template" id="wizzy-search-results-product" wizzy-override="">
<li
  class="
    grid__item wizzy-result-product wizzy-product-[[id]]
    [[#groupId]]has-variations wizzy-group-product-[[groupId]][[/groupId]]
  "
  style="position:relative;"
  itemprop="itemListElement"
  itemscope=""
  itemtype="https://schema.org/ListItem"
  data-gatitle="[[&name]]"
  data-gaid="[[id]]"
  data-gaurl="[[&url]]"
  data-gaprice="[[sellingPrice]]"
  title="[[& name ]]"
  data-id="[[id]]"
  data-groupId="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
  data-gavaraint="XS"
  data-gatype="[[productType]]"
  data-gavendor="[[brand]]"
  data-gastock="[[inStock]]"
  data-gaindex=""
  data-gadiscount="[[#discountPercentage]] [[discountPercentage]] [[/discountPercentage]]"
>
  <span class="CLS_item_span" style="display:none !important;" data-price="1199" data-ltytype="HPC"></span>

  <!-- <meta itemprop="position" content="1"> -->

  <meta itemprop="position" content="1">

  <meta itemprop="image" content="[[mainImage]]">
  <meta
    itemprop="url"
    content="[[&url]]"
  >
  <meta itemprop="name" content="[[&name]]">

  <div class="hw_deal_single">
    <div class="hw_product_box">
      
      
        <span
          class="PLP_wislist"
          data-plp-wislist="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
          onclick="event.stopPropagation(); handleKpAndShopifyLogin('https://headsupfortails.com/');"
        ></span>
      
      <a href="[[&url]]">
        <div class="hw_product_box_img">
          [[#badge]]
          <span class="PR_sale_bades" style="color: [[textColor]]; background-color: [[backgroundColor]];"
            >[[text]]</span
          >
          [[/badge]] [[#sale_label]]
          
          [[/sale_label]]
          <img
            srcset="[[mainImage]]"
            src="[[mainImage]];width=533"
            alt="[[name]]"
            class="motion-reduce"
          >
          [[#reviewCount]]
          <div class="hw_product_review">
            <p>[[reviewCount]]</p>
          </div>
          [[/reviewCount]]
        </div>
      </a>
      <!-- rating section -->

      <!-- rating section -->
    </div>
  </div>
  <div class="hw_proddesc pro_id_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
    <div class="hw_prod_inner">
      <div class="hw_proddesc_inner">
        <div
          class="mob_plp_btn"
          data-sizechart="[[productSizeChart]]"
          data-productid="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
          data-collectionid=""
          data-collectiontitle=""
          style="display:none;"
        >
          <div class="hw_plp_offersList" style="display:none">
            <ul>
              <li>
                <div class="offer-text">
                  Extra ₹150 off on your first order above ₹1499. Use Code : <span class="coupnpdp_code"> NEW150 </span>
                  <!-- span class="offerr_star">*</span -->
                </div>
              </li>

              <li>
                <div class="offer-text">
                  Extra ₹100 off on all orders above ₹2999. Use Code : <span class="coupnpdp_code"> SAVE100 </span>
                  <!-- span class="offerr_star">*</span -->
                </div>
              </li>

              <li>
                <div class="offer-text">
                  Extra ₹125 off on all orders above ₹3499. Use Code : <span class="coupnpdp_code"> SAVE125 </span>
                  <!-- span class="offerr_star">*</span -->
                </div>
              </li>

              <li>
                <div class="offer-text">
                  Extra ₹250 off on all orders above ₹4999. Use Code : <span class="coupnpdp_code"> SAVE250 </span>
                  <!-- span class="offerr_star">*</span -->
                </div>
              </li>
            </ul>
          </div>

          [[#isPersonalisedProduct]]
          <div class="persolised_btn">
            <a href="[[& url]]">View</a>
          </div>
          [[/isPersonalisedProduct]]

          [[^isPersonalisedProduct]] [[#inStock]]

          [[#showQuickDrawer]]
          <button class="view-details-btn" data-handle="[[handle]]">
            Add
            <div class="loading-overlay__spinner hidden">
              <svg
                aria-hidden="true"
                focusable="false"
                role="presentation"
                class="spinner"
                viewBox="0 0 66 66"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
              </svg>
            </div>
          </button>
          [[/showQuickDrawer]]

          [[^showQuickDrawer]]

          <product-form class="product-forma test2">
            <form
              method="post"
              action="/cart/add"
              accept-charset="UTF-8"
              class="form no_bold_options"
              enctype="multipart/form-data"
              novalidate="novalidate"
              data-type="add-to-cart-form"
            >
              <input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"
              ><input
                type="hidden"
                name="id"
                id="DYN_VaraintId_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
                value="[[id]]"
              >
              <div class="product-form__buttonss clsNewbtnsBox_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
                <span
                  class="CLS_GAdata"
                  data-coptions="2"
                  data-chandle="[[handle]]"
                  data-cid="264889794622"
                  data-ctitle="All"
                  data-cqty="1"
                ></span>
                [[#inStock]]
                <button
                  type="submit"
                  name="add"
                  class="product-form__submit button button--full-width button--primary clsVartAddToCart"
                  aria-haspopup="dialog"
                >
                  <span> Add </span>
                  <div class="loading-overlay__spinner hidden">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      role="presentation"
                      class="spinner"
                      viewBox="0 0 66 66"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                    </svg>
                  </div>
                </button>
                [[/inStock]] [[^inStock]]
                <button
                  class="button button--full-width button--primary clsVartSoldOut CLS_notifybutton"
                  id="restock-kittos-chicken-salmon-cat-treats-combo"
                  type="button"
                >
                  Notify
                </button>
                [[/inStock]]
              </div>
              <input
                type="hidden"
                name="product-id"
                value="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"

              ><input type="hidden" name="section-id" value="template--17501234626622__product-grid">
            </form>
          </product-form>
          [[/showQuickDrawer]] [[/inStock]] [[^inStock]]
          <button
            class="button button--full-width button--primary clsVartSoldOut CLS_notifybutton"
            id="restock-kittos-purr-fect-chicken-jerky-strips-cat-treats-35-gms"
            type="button"
            style="justify-content: center; align-items: center !important; display: flex !important;"
          >
            Notify
          </button>
          [[/inStock]] [[/isPersonalisedProduct]]

          
        </div>
        [[#reviewCount]]
        <div class="hw_product_review_list" data-reviewcount="1" style="display:none;" bis_skin_checked="1">
          <p>[[reviewCount]]</p>
        </div>
        [[/reviewCount]]

        <div class="hw_product_brand">
          <a href="[[&url]]">[[brand]]</a>
        </div>
        <div class="hw_protitle">
          <a href="[[&url]]">
            <p>[[name]]</p>
          </a>
        </div>

        [[#swatch_count]]
        <div class="hw_mobile_vrts_count">
          <a href="/products/hpc-saras-wholesome-food-classic-chicken-and-brown-rice-dog-food">
            <span
              >[[#productWeight]][[productWeight]][[/productWeight]]
              [[#productWeight]][[#productPackSize]]/[[/productPackSize]][[/productWeight]]
              [[#productPackSize]][[productPackSize]][[/productPackSize]]
              [[#productPackSize]][[#productSize]]/[[/productSize]][[/productPackSize]]
              [[#productSize]][[productSize]][[/productSize]]</span
            >[[#swatch_count]]+ [[swatch_count]] more[[/swatch_count]]
          </a>
        </div>
        [[/swatch_count]]

        
      </div>
    </div>

    <div class="CLS_NewATCWidget">
      
      <!-- options -->
      [[#multiple_swatch]]
      <div class="CLS_optionsOuter CLS_optionsOuter_double doubleOptionBtn_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
        [[#product_weights]]
        <div class="CLS_optionsItems">
          [[#values]]
          <button
            type="button"
            data-variant-text="[[value]]"
            data-variationid="[[variationId]]"
            data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
            data-variant-id="[[variationId]]"
            data-vprice="₹4,050"
            data-vcprice="₹4,500"
            data-vdiscount="10"
            id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
            class="product-item-swatch-item singleOptionBtn [[#isSelected]]activeBox[[/isSelected]] [[^inStock]]disabled[[/inStock]]"
          >
            [[value]]
            
          </button>
          [[/values]]
        </div>
        [[/product_weights]]

        [[#product_pack_sizes]]
        <div class="CLS_optionsItems">
          [[#values]]
          <button
            type="button"
            data-variant-text="[[value]]"
            data-variationid="[[variationId]]"
            data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
            data-variant-id="[[variationId]]"
            data-vprice="₹4,050"
            data-vcprice="₹4,500"
            data-vdiscount="10"
            id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
            class="product-item-swatch-item singleOptionBtn [[#isSelected]]activeBox[[/isSelected]] [[^inStock]]disabled[[/inStock]]"
          >
            [[value]] [[#swatch_discount]]
            <span> [[swatch_discount]]% </span>
            [[/swatch_discount]]
          </button>
          [[/values]]
        </div>
        [[/product_pack_sizes]] [[#sizes]]
        <div class="CLS_optionsItems">
          [[#values]]
          <button
            type="button"
            data-variationid="[[variationId]]"
            data-variant-text="[[value]]"
            data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
            data-variant-id="[[variationId]]"
            data-vprice=""
            data-vcprice="0"
            data-vdiscount="0"
            id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
            class="product-item-swatch-item [[#isSelected]]activeBox[[/isSelected]]   sdp_noDiscountBox  singleOptionBtn [[^inStock]]disabled[[/inStock]]"
          >
            [[value]] [[#swatch_discount]]
            <span> [[swatch_discount]]% </span>
            [[/swatch_discount]]
          </button>
          [[/values]]
        </div>
        [[/sizes]]
      </div>
      [[/multiple_swatch]] [[#single_swatch]]
      <div class="CLS_optionsOuter CLS_optionsOuter_single">
        <div class="CLS_optionsItems">
          <div class="singleOptionBtn_7934262116414 single_option_var">
            [[#sizes]] [[#values]]
            <button
              type="button"
              data-variationid="[[variationId]]"
              data-variant-text="[[value]]"
              data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
              data-variant-id="[[variationId]]"
              data-vprice=""
              data-vcprice="0"
              data-vdiscount="0"
              id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
              class="product-item-swatch-item [[#isSelected]]activeBox[[/isSelected]]   sdp_noDiscountBox  singleOptionBtn [[^inStock]]disabled[[/inStock]]"
            >
              [[value]] [[#swatch_discount]]
              <span> [[swatch_discount]]% </span>
              [[/swatch_discount]]
            </button>
            [[/values]] [[/sizes]] [[#product_pack_sizes]] [[#values]]
            <button
              type="button"
              data-variant-text="[[value]]"
              data-variationid="[[variationId]]"
              data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
              data-variant-id="[[variationId]]"
              data-vprice="₹4,050"
              data-vcprice="₹4,500"
              data-vdiscount="10"
              id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
              class="product-item-swatch-item singleOptionBtn [[#isSelected]]activeBox[[/isSelected]] [[^inStock]]disabled[[/inStock]]"
            >
              [[value]] [[#swatch_discount]]
              <span> [[swatch_discount]]% </span>
              [[/swatch_discount]]
            </button>
            [[/values]] [[/product_pack_sizes]] [[#product_weights]] [[#values]]
            <button
              type="button"
              data-variant-text="[[value]]"
              data-variationid="[[variationId]]"
              data-parent-id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
              data-variant-id="[[variationId]]"
              data-vprice="₹4,050"
              data-vcprice="₹4,500"
              data-vdiscount="10"
              id="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]_[[value]]"
              class="product-item-swatch-item singleOptionBtn [[#isSelected]]activeBox[[/isSelected]] [[^inStock]]disabled[[/inStock]]"
            >
              [[value]] [[#swatch_discount]]
              <span> [[swatch_discount]]% </span>
              [[/swatch_discount]]
            </button>
            [[/values]] [[/product_weights]]
          </div>
        </div>
      </div>

      [[/single_swatch]]

      <div class="hw_card_btnprice">
        <div class="hw_fullprice sdp_price_7934262116414">
          <span class="hw_productPrice" content=""> ₹[[sellingPrice]] </span>
          [[#discountPercentage]]
          <div class="hw_withdis">
            <span class="hw_compare_price" content="">₹[[price]]</span>
            <span class="hw_offs"> ([[discountPercentage]]%)</span>
          </div>
          [[/discountPercentage]]
        </div>

        [[#isPersonalisedProduct]]
        <div class="persolised_btn">
          <a href="[[& url]]">View</a>
        </div>
        [[/isPersonalisedProduct]]

        [[^isPersonalisedProduct]]
        <product-form class="product-forma test2">
          <form
            method="post"
            action="/cart/add"
            accept-charset="UTF-8"
            class="form no_bold_options"
            enctype="multipart/form-data"
            novalidate="novalidate"
            data-type="add-to-cart-form"
          >
            <input type="hidden" name="form_type" value="product"><input type="hidden" name="utf8" value="✓"
            ><input
              type="hidden"
              name="id"
              id="DYN_VaraintId_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
              value="[[id]]"
            >
            <div class="product-form__buttonss clsNewbtnsBox_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
              <span
                class="CLS_GAdata"
                data-coptions="2"
                data-chandle="[[handle]]"
                data-cid="264889794622"
                data-ctitle="All"
                data-cqty="1"
              ></span>
              [[#inStock]]
              <button
                type="submit"
                name="add"
                class="product-form__submit button button--full-width button--primary clsVartAddToCart"
                aria-haspopup="dialog"
              >
                <span> Add </span>
                <div class="loading-overlay__spinner hidden">
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    role="presentation"
                    class="spinner"
                    viewBox="0 0 66 66"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                  </svg>
                </div>
              </button>
              [[/inStock]] [[^inStock]]
              <button
                class="button button--full-width button--primary clsVartSoldOut CLS_notifybutton"
                id="restock-kittos-chicken-salmon-cat-treats-combo"
                type="button"
              >
                Notify
              </button>
              [[/inStock]]
            </div>
            <input
              type="hidden"
              name="product-id"
              value="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"

            ><input type="hidden" name="section-id" value="template--17501234626622__product-grid">
          </form>
        </product-form>
        [[/isPersonalisedProduct]]
      </div>

      <div style="font-size:0px;">
        <a href="[[&url]]">
          <span class="CLS_max-discount">
            [[#maxVariantDiscountPercentage]]Upto
            <strong>[[maxVariantDiscountPercentage]]%</strong>Off[[/maxVariantDiscountPercentage]]
            [[#maxVariantDiscountPercentage]][[#sale_label]]+[[/sale_label]][[/maxVariantDiscountPercentage]]
            [[#sale_label]][[sale_label]] [[/sale_label]] [[#maxVariantDiscountPercentage]]<strong
            ></strong> [[/maxVariantDiscountPercentage]] [[^maxVariantDiscountPercentage]][[#sale_label]]<strong
            ></strong> [[/sale_label]][[/maxVariantDiscountPercentage]]
          </span>
        </a>
      </div>

      
      <!--
        div class="hw_plus">
        <div class="CFP_btns" onclick="update_cart('7728625909822')" data-id="7728625909822">Add</div>
        </div
      -->
    </div>
  </div>
</li>

</script><div id="product-popup" style="display:none;">
  <div class="pro_popup_outeroverlay"></div>
  <div class="popup-content">
    <div class="popup_content_inner">
      <div class="popup_review">
        <p></p>
        <a href=""><span></span> Reviews</a>
      </div>
      <div class="product_pop_img">
        <div class="pop_product_img"></div>
      </div>
      <div class="product_pop_text">
        <span class="close-btn">×</span>
        <div id="product-details" class="product_detailpops">
          <div id="popuo-vendor">
            <a href="">
              <h3></h3>
            </a>
          </div>
          <div class="pdp_wishlist">
            <div class="wishlist_tooltip" style="display:none;">
              <div class="w_tip_inner"></div>
            </div>
          </div>
          <div id="popup-title">
            <a href="">
              <h2></h2>
            </a>
          </div>
          <div class="plp_popusp"></div>
          <div id="popup-images"></div>

          <div id="popup-variants"></div>
          <div id="popup-offers" style="display:none;">
            <div class="OFS_outer">
              <div class="OFS_list">
                <div class="variant_value">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="21" viewBox="0 0 22 21" fill="none">
                    <path d="M12.9078 21C12.4124 21 11.9697 20.6379 11.5397 20.2863C11.277 20.0712 10.9168 19.7767 10.743 19.7767C10.5694 19.7767 10.2093 20.0712 9.94653 20.2863C9.47554 20.6714 8.94131 21.1091 8.35312 20.9744C7.74612 20.8364 7.44897 20.1982 7.18674 19.6354C7.05587 19.3538 6.85761 18.9283 6.71672 18.8601C6.5673 18.7871 6.10338 18.8997 5.79647 18.9734C5.199 19.1172 4.52217 19.2794 4.04361 18.8977C3.56334 18.5142 3.57188 17.8156 3.57994 17.1996C3.58385 16.8853 3.58971 16.4107 3.48862 16.2837C3.38876 16.1587 2.92656 16.0598 2.62062 15.9944C2.01558 15.865 1.33045 15.7182 1.06187 15.1615C0.797197 14.6134 1.10607 13.9917 1.37806 13.4433C1.51944 13.1591 1.73284 12.7292 1.69548 12.5644C1.66178 12.4166 1.29407 12.1312 1.05088 11.9422C0.558404 11.5604 0 11.1267 0 10.4997C0 9.87269 0.558405 9.43929 1.05113 9.05693C1.29432 8.86819 1.66203 8.58276 1.69572 8.4348C1.73308 8.26999 1.51968 7.84002 1.37855 7.55556C1.10631 7.00717 0.797686 6.38577 1.0626 5.83713C1.33119 5.28068 2.01631 5.13394 2.62111 5.00453C2.92705 4.9391 3.38925 4.84021 3.48887 4.71544C3.59044 4.58823 3.58458 4.11333 3.58067 3.79909C3.57286 3.18306 3.56431 2.48475 4.04434 2.10117C4.52266 1.7193 5.19997 1.88191 5.7972 2.02548C6.1046 2.09922 6.56803 2.2108 6.71721 2.13902C6.85834 2.0709 7.05636 1.64556 7.18747 1.36379C7.44946 0.800751 7.74637 0.162749 8.35336 0.0247958C8.94082 -0.108518 9.47603 0.32756 9.94678 0.712852C10.2097 0.927961 10.5699 1.22242 10.7435 1.22242C10.9171 1.22242 11.2772 0.927961 11.54 0.713096C12.0112 0.32756 12.5452 -0.109495 13.1336 0.0247958C13.7404 0.162749 14.0375 0.800995 14.2997 1.36404C14.4309 1.64556 14.6289 2.07114 14.77 2.13926C14.9197 2.21129 15.3829 2.09946 15.6898 2.02572C16.2872 1.88216 16.9643 1.71954 17.4429 2.10142C17.9231 2.485 17.9146 3.18331 17.9065 3.79958C17.9026 4.11382 17.8968 4.58872 17.9979 4.71544C18.0977 4.84021 18.5599 4.93934 18.8659 5.00478C19.4709 5.13418 20.156 5.28068 20.4246 5.83738C20.6893 6.38577 20.3804 7.00742 20.1084 7.55581C19.967 7.84026 19.7536 8.26999 19.791 8.4348C19.8247 8.58276 20.1924 8.86819 20.4356 9.05693C20.9281 9.43929 21.4865 9.87269 21.4865 10.4997C21.4865 11.1267 20.9281 11.5601 20.4354 11.9425C20.1922 12.1312 19.8245 12.4164 19.7908 12.5648C19.7534 12.7297 19.9668 13.1594 20.1079 13.4438C20.3802 13.9922 20.6888 14.6136 20.4239 15.1623C20.1553 15.7187 19.4702 15.8655 18.8654 15.9946C18.5594 16.0603 18.0972 16.1592 17.9974 16.284C17.896 16.4112 17.9019 16.8861 17.9058 17.2003C17.9136 17.8161 17.9222 18.5144 17.4421 18.898C16.9638 19.2799 16.2865 19.117 15.6893 18.9737C15.3819 18.8999 14.9185 18.7879 14.7693 18.8604C14.6281 18.9283 14.4301 19.3538 14.299 19.6354C14.037 20.1987 13.7401 20.8367 13.1331 20.9746C13.0569 20.9919 12.9817 21 12.9078 21ZM6.56559 17.8613C6.768 17.8613 6.96211 17.894 7.14108 17.9802C7.59596 18.1994 7.83817 18.7197 8.07233 19.223C8.1883 19.472 8.42954 19.9901 8.56944 20.0219C8.69958 20.0448 9.12443 19.6964 9.32806 19.5299C9.76707 19.171 10.2207 18.7998 10.743 18.7998C11.2653 18.7998 11.7192 19.1712 12.1579 19.5299C12.3616 19.6964 12.7737 20.038 12.917 20.0219C13.0565 19.9899 13.2979 19.472 13.4137 19.223C13.6476 18.7197 13.8898 18.1999 14.3449 17.9802C14.8079 17.7568 15.3714 17.8928 15.9171 18.0239C16.1796 18.0869 16.7267 18.2185 16.8322 18.1345C16.9394 18.049 16.9323 17.4838 16.9289 17.2123C16.9218 16.6526 16.9145 16.0742 17.2339 15.6743C17.5513 15.2768 18.1151 15.1562 18.6605 15.0395C18.9276 14.9823 19.4831 14.8634 19.5439 14.7377C19.6006 14.6197 19.352 14.1187 19.2326 13.878C18.9823 13.3738 18.7233 12.8522 18.838 12.3483C18.9491 11.8595 19.4001 11.5093 19.8359 11.1709C20.0718 10.9883 20.5098 10.6484 20.5098 10.4997C20.5098 10.351 20.0718 10.0111 19.8364 9.82825C19.4003 9.48984 18.9494 9.13995 18.8383 8.65089C18.7238 8.14693 18.9828 7.6254 19.2331 7.1212C19.3525 6.88045 19.6013 6.37967 19.5444 6.26149C19.4836 6.1355 18.9281 6.01684 18.6613 5.9597C18.1158 5.84299 17.5518 5.72238 17.2344 5.32512C16.9152 4.92542 16.9226 4.34675 16.9296 3.78737C16.9331 3.51586 16.9401 2.95038 16.833 2.86492C16.728 2.78093 16.1805 2.91253 15.9176 2.97553C15.3721 3.10664 14.8086 3.2424 14.3454 3.01899C13.8905 2.79948 13.6483 2.27941 13.4142 1.77643C13.2982 1.52738 13.0572 1.00927 12.917 0.977526C12.7827 0.954331 12.3618 1.303 12.1582 1.46927C11.7194 1.82844 11.2658 2.19957 10.7435 2.19957C10.2212 2.19957 9.76756 1.8282 9.32855 1.46927C9.12492 1.30275 8.70007 0.955796 8.56944 0.977282C8.42978 1.00902 8.1883 1.52714 8.07257 1.77619C7.83842 2.27917 7.59645 2.79924 7.14157 3.01874C6.67863 3.24191 6.1151 3.10664 5.56915 2.97528C5.30667 2.91204 4.75901 2.78068 4.65402 2.86443C4.54683 2.95013 4.55391 3.51537 4.55733 3.78688C4.56441 4.34651 4.57174 4.92518 4.25237 5.32463C3.93496 5.72213 3.37118 5.84275 2.82572 5.95946C2.5586 6.0166 2.00313 6.1355 1.94233 6.26125C1.88568 6.37918 2.13424 6.88021 2.25364 7.12095C2.50391 7.62515 2.76297 8.14669 2.64821 8.65064C2.53711 9.13946 2.08614 9.48959 1.65031 9.828C1.41469 10.0111 0.976658 10.351 0.976658 10.4997C0.976658 10.6484 1.41469 10.9885 1.65006 11.1712C2.08614 11.5096 2.53711 11.8592 2.64821 12.3483C2.76272 12.8522 2.50366 13.3735 2.2534 13.878C2.134 14.1187 1.8852 14.6195 1.94209 14.7377C2.00288 14.8639 2.55836 14.9826 2.82547 15.0397C3.37069 15.1564 3.93471 15.277 4.25213 15.6745C4.57125 16.0742 4.56392 16.6526 4.55684 17.2123C4.55343 17.4838 4.54634 18.0493 4.65353 18.1347C4.75852 18.2175 5.30594 18.0871 5.56891 18.0239C5.90317 17.9433 6.24475 17.8613 6.56559 17.8613ZM7.67019 14.2633L14.5068 7.42665C14.6975 7.23595 14.6975 6.92684 14.5068 6.73615C14.3161 6.54546 14.007 6.54546 13.8163 6.73615L6.97969 13.5728C6.789 13.7634 6.789 14.0726 6.97969 14.2633C7.07516 14.3587 7.19993 14.4063 7.32494 14.4063C7.44995 14.4063 7.57472 14.3587 7.67019 14.2633ZM8.3016 9.76721C7.35937 9.76721 6.59244 9.00053 6.59244 8.05805C6.59244 7.11558 7.35937 6.3489 8.3016 6.3489C9.24383 6.3489 10.0107 7.11558 10.0107 8.05805C10.0107 9.00053 9.24383 9.76721 8.3016 9.76721ZM8.3016 7.32556C7.89775 7.32556 7.5691 7.65421 7.5691 8.05805C7.5691 8.4619 7.89775 8.79055 8.3016 8.79055C8.70544 8.79055 9.03409 8.4619 9.03409 8.05805C9.03409 7.65421 8.70544 7.32556 8.3016 7.32556ZM13.1849 14.6505C12.2427 14.6505 11.4757 13.8836 11.4757 12.9413C11.4757 11.9991 12.2427 11.2322 13.1849 11.2322C14.1271 11.2322 14.894 11.9991 14.894 12.9413C14.894 13.8836 14.1271 14.6505 13.1849 14.6505ZM13.1849 12.2089C12.781 12.2089 12.4524 12.5375 12.4524 12.9413C12.4524 13.3452 12.781 13.6738 13.1849 13.6738C13.5887 13.6738 13.9174 13.3452 13.9174 12.9413C13.9174 12.5375 13.5887 12.2089 13.1849 12.2089Z" fill="black"></path>
                  </svg>
                </div>
                <ul></ul>
              </div>
            </div>
          </div>
          <div class="pop_pdp_sizecart" style="display:none">
            <div class="popPDP_size_btn">
              <p>Not sure what to pick? 🐶 <span>Check size chart</span></p>
            </div>

            <div class="popsize_chart_overlay" style="display:none">
              <div class="popsdp_prod_sizechart">
                <button type="button"></button>
                <img src="" alt="">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="popup_price_btn">
      <div id="popup-price"></div>
      <div id="popup-add-to-cart"></div>
    </div>
  </div>
</div><script>
\$(document).ready(function() {
  \$(document).on('click', '.view-details-btn', function() {

\$('body').css('overflow', 'hidden');

    //add loader
    \$(this).find('.loading-overlay__spinner').removeClass('hidden');
        setTimeout(function () {
        \$('.loading-overlay__spinner').addClass('hidden');
    },1000);
    
    var productHandle = \$(this).data('handle'); // get the product handle
    
    //product usp include in popup
    var parentcardusp = \$(this).parent().parent().find('.hw_produt_tag').html();
    \$('.plp_popusp').html(parentcardusp);

    //product offers
     var parent_pdp_offer = \$(this).parent().find('.hw_plp_offersList ul').html();
    if(parent_pdp_offer && \$.trim(parent_pdp_offer) !== ""){
      \$('#popup-offers').show();
    \$('#popup-offers ul').html(parent_pdp_offer);
    }
    
    // for size chart
    var prodcy_sizechart = \$(this).parent().data('sizechart');

        if(prodcy_sizechart && \$.trim(prodcy_sizechart) !== ""){   
     \$('.pop_pdp_sizecart').show();
     \$('.popsdp_prod_sizechart img').attr('src', prodcy_sizechart);
     }

    // for wishlist
    var prodcy_product_id = \$(this).parent().data('productid');
    
    \$('#product-details .wishlist_icon').attr('data-wishlistid', prodcy_product_id);
    
  var recom_collectionId = \$(this).parent().data('collectionid');
      var recom_collectiontitle = \$(this).parent().data('collectiontitle');
    
   // FOr reviews
    let pop_review_list = \$(this).parent().siblings('.hw_product_review_list').text();   
    var prodcy_reviewCount = \$(this).parent().siblings('.hw_product_review_list').data('reviewcount');
    if(pop_review_list && \$.trim(pop_review_list) !== ""){
      \$('.popup_review').show();
       
    \$('.popup_review p').html(pop_review_list);
   \$('.popup_review a').attr('href', \`https://headsupfortails.com/products/\${productHandle}#pdpfadinid\`);
    \$('.popup_review a span').html(prodcy_reviewCount);
    }
    else{
      \$('.popup_review').hide();
    }
   // end review


    \$.ajax({
      url: '/products/' + productHandle + '.js',
      method: 'GET',
      dataType: 'json',
      success: function(productData) {
         \$('#popuo-vendor a').attr('href', \`https://headsupfortails.com/products/\${productHandle}\`);
           \$('#popuo-vendor h3').text(productData.vendor);
        
        \$('#popup-title h2').text(productData.title);
         \$('#popup-title a').attr('href', \`https://headsupfortails.com/products/\${productHandle}\`);

        
        // popup images
        var pop_pro_img ="";
          productData.images.forEach(function(index) {

            let imgWsiZe = index.split('?')[0];
            //console.log(um);
            let popnewSrc = imgWsiZe.replace(/\\.(jpg|png|webp|gif)\$/, '_600x600.\$1');
              pop_pro_img +=  \`<img src="\${popnewSrc}">\`
          });
            //console.log(pop_pro_img);
        \$('.pop_product_img').html(pop_pro_img);
        \$('#popup-price').text('₹' + (productData.price / 100).toFixed(2));
          
         \$('#popup-price').attr('date-popprice', (productData.price / 100).toFixed(2));

         if (productData.compare_at_price) {
            \$('#popup-price').text('₹' + (productData.price / 100).toFixed(2));
            \$('#popup-price').attr('date-popprice', (productData.price / 100).toFixed(2));
             }
              else{
                   \$('#popup-price').text('MRP: ₹' + (productData.price / 100).toFixed(2));
              } 
        if (productData.compare_at_price) {
          var discountPercentage = (((productData.compare_at_price - productData.price) / productData.compare_at_price) * 100).toFixed();
          \$('#popup-price').append(\`<div class="pro_pop_comp"> <span class="compare-price">MRP: <s>\$₹{(productData.compare_at_price / 100).toFixed()}</s></span> <span class="discount">(\${discountPercentage}% off)</span></div>\`);
        }

        var variantOptions = {};
        productData.options.forEach(function(option) {
          variantOptions[option.name] = [];
        });

        productData.variants.forEach(function(variant) {
          variant.options.forEach(function(optionValue, index) {
            var optionName = productData.options[index].name;
            if (!variantOptions[optionName].some(function(option) {
              return option.value === optionValue;
            })) {
              variantOptions[optionName].push({
                value: optionValue,
                variantId: variant.id,
                price: variant.price,
                compareAtPrice: variant.compare_at_price,
                available: variant.available
              });
            }
          });
        });

        var variantsHTML = '';
        var primaryOption = productData.options[0].name;
        var secondaryOption = productData.options[1] ? productData.options[1].name : null;

        for (var optionType in variantOptions) {
          variantsHTML += \`<div class="pop_single_vraint"><label class="\${optionType.replace(' ','-').toLowerCase()}">\${optionType}:</label>
          <div class="popvarient" id="variant-options-\${optionType}">\`;
          variantOptions[optionType].forEach(function(option, index) {
            var uniqueId = \`variant-\${option.variantId}-\${optionType.replace(/\\s/g, '-')}\`;
            var discountHTML = '';
            if (!secondaryOption || (optionType === secondaryOption && productData.options.length === 2)) {
              if (option.compareAtPrice > option.price) {
                discountHTML = \`<div class="pro_pop_comp"><span class="variant-discount" data-price="\${option.price}" data-compare="\${option.compareAtPrice}"> \${(((option.compareAtPrice - option.price) / option.compareAtPrice) * 100).toFixed()}% </span></div>\`;
              }
            }
            variantsHTML += \`
              <div class="pop_variant">
                <input type="radio" id="\${uniqueId}" data-variant="\${option.available}" 
                name="variant-\${optionType}" value="\${option.value}" data-variant-id="\${option.variantId}"
                \${option.available ? (index === 0 ? 'checked' : '') : 'disabled'}>
                <label class="\${option.available ? '' : 'unavailable'}" for="\${uniqueId}">\${option.value} </label>
                \${discountHTML}
              </div>\`;
          });
          variantsHTML += '</div></div>';
        }

        if (productData.variants.length === 1) {
          \$('#selected-variant-id').val(productData.variants[0].id);
          \$('#popup-variants').hide();
        } else {
          \$('#popup-variants').html(variantsHTML).show();
        }

        \$('#popup-add-to-cart').html(\`
        <product-form class="product-forma">
          <form action="/cart/add" method="post" id="product-form" data-type="add-to-cart-form" class="form no_bold_options">
            <input type="hidden" name="id" id="selected-variant-id" value="\${productData.variants[0].id}">
             <span class="CLS_GAdata" data-coptions="\${productData.options.length}" data-chandle="\${productHandle}"
                      data-cid="\${recom_collectionId}" data-ctitle="\${recom_collectiontitle}" data-cqty="1"></span>
            <button type="submit" id="add-to-cart-btn" 
            class="product-form__submit button button--full-width button--primary clsVartAddToCart">Add
              <div class="loading-overlay__spinner hidden">
                <svg aria-hidden="true" focusable="false" role="presentation" class="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
                  <circle class="path" fill="none" stroke-width="6" cx="33" cy="33" r="30"></circle>
                </svg>
              </div></button>
              <input type="hidden" name="product-id" value="\${prodcy_product_id}">
          </form>
        </product-form>
        \`);
 \$('#product-popup').show();
        \$('.popup-content').css('transform', 'translateY(0%)');
        function isMatchingVariant(variant, selectedOptions, productOptions) {
          for (var i = 0; i < variant.options.length; i++) {
            var optionName = productOptions[i].name;
            if (selectedOptions[optionName] !== variant.options[i]) {
              return false;
            }
          }
          return true;
        }

        function updateVariantSelection() {
          var selectedOptions = {};
          \$('input[name^="variant-"]:checked').each(function() {
            var optionType = \$(this).attr('name').replace('variant-', '');
            selectedOptions[optionType] = \$(this).val();
          });

          var matchingVariant = productData.variants.find(function(variant) {
            return isMatchingVariant(variant, selectedOptions, productData.options);
          });

          if (matchingVariant) {
             if (matchingVariant.compare_at_price) {
            \$('#popup-price').text('₹' + (matchingVariant.price / 100).toFixed(2));
             \$('#popup-price').attr('date-popprice', (matchingVariant.price / 100).toFixed(2));
             }
              else{
                   \$('#popup-price').text('MRP: ₹' + (matchingVariant.price / 100).toFixed(2));
              \$('#popup-price').attr('date-popprice', (matchingVariant.price / 100).toFixed(2));
              } 
            if (matchingVariant.compare_at_price) {
              var discountPercentage = (((matchingVariant.compare_at_price - matchingVariant.price) / matchingVariant.compare_at_price) * 100).toFixed();
              \$('#popup-price').append(\` <div class="pro_pop_comp"><span class="compare-price">MRP: <s>₹\${(matchingVariant.compare_at_price / 100).toFixed()}</s></span> <span class="discount">(\${discountPercentage}% off)</span></div>\`);
            }
            \$('#selected-variant-id').val(matchingVariant.id);
          }

          // Update secondary discounts based on first variant
          if (secondaryOption) {
            var firstValue = selectedOptions[primaryOption];
            \$('input[name^="variant-' + secondaryOption + '"]').each(function() {
              var secondValue = \$(this).val();
              var matchingVariant = productData.variants.find(function(v) {
                return v.options[0] === firstValue && v.options[1] === secondValue;
              });
              \$(this).parent('.pop_variant').find('.variant-discount').remove();
              if (matchingVariant && matchingVariant.compare_at_price > matchingVariant.price) {
                var percent = (((matchingVariant.compare_at_price - matchingVariant.price) / matchingVariant.compare_at_price) * 100).toFixed();
                \$(this).parent('.pop_variant').append(\`<span class="variant-discount"> \${percent}% </span>\`);
              }
            });

            // Update availability for secondary options
            \$('input[name^="variant-' + secondaryOption + '"]').each(function() {
              var optionValue = \$(this).val();
              var isAvailable = productData.variants.some(function(variant) {
                return variant.options[0] === selectedOptions[primaryOption] &&
                       variant.options[1] === optionValue &&
                       variant.available;
              });
              \$(this).prop('disabled', !isAvailable);
              \$(this).next('label').toggleClass('unavailable', !isAvailable);
              if (!isAvailable) {
                \$(this).prop('checked', false);
              }
            });

            // Update availability for primary options
            \$('input[name^="variant-' + primaryOption + '"]').each(function() {
              var optionValue = \$(this).val();
              var isPrimaryAvailable = productData.variants.some(function(variant) {
                return variant.options[0] === optionValue &&
                       variant.available &&
                       \$('input[name^="variant-' + secondaryOption + '"][value="' + variant.options[1] + '"]').prop('disabled') === false;
              });
              \$(this).prop('disabled', !isPrimaryAvailable);
              \$(this).next('label').toggleClass('unavailable', !isPrimaryAvailable);
              if (!isPrimaryAvailable) {
                \$(this).prop('checked', false);
              }
            });
          }
        }

        function selectFirstAvailableCombination() {
          productData.variants.some(function(variant) {
            if (variant.available) {
              variant.options.forEach(function(optionValue, index) {
                var optionType = productData.options[index].name;
                \$(\`input[name="variant-\${optionType}"][value="\${optionValue}"]\`).prop('checked', true);
              });
              updateVariantSelection();
              return true;
            }
            return false;
          });
        }

        selectFirstAvailableCombination();
        \$('input[name^="variant-"]').on('change', updateVariantSelection);
      },
      error: function() {
        window.location.href = "https://headsupfortails.com/products/"+productHandle;
      
      }
    });
  });



/* Fit info code
      \$('.PDP_MIB').click(function(){
        \$('.PDP_popover_content').toggle();
      })
    \$('.PDP_popover_head button').click(function(){
        \$('.PDP_popover_content').hide();
      })
*/
//popup close code
  \$('.close-btn, .pro_popup_outeroverlay').on('click', function() {
    \$('body').css('overflow', 'auto');//add overflow hidden to body
    \$('.pop_product_img img').attr('src', '');//empty image src from popup
    \$('.plp_popusp').html(' '); //remove usp from popup
     \$('#product-details .wishlist_icon').removeClass('WHL_removeBtn'); // wishlist icon replaced
        \$('#product-details .wishlist_icon').addClass('WHL_addBtn');  // wishlist icon replaced
     \$('.popup-content').css('transform', 'translateY(100%)'); // add transition in popup
    \$('#product-popup').hide();
      \$('#popup-offers').hide();
    \$('.pop_pdp_sizecart').hide();
  });
});
</script><script type="text/template" id="wizzy-search-wrapper" wizzy-override="">
    <div
    class="
        wizzy-search-wrapper [[#inOnCategoryPage]]wizzy-category-page[[/inOnCategoryPage]] [[#displayTileView]]display-tile-view[[/displayTileView]]
        [[#hasFacets]]has-facets[[/hasFacets]]
        [[#hasToDisplayFiltersAtTop]]has-filters-button-at-top[[/hasToDisplayFiltersAtTop]]
        [[#hasLeftFacets]]has-left-facets[[/hasLeftFacets]]
        [[#hasTopFacets]]has-top-facets[[/hasTopFacets]]
        [[#displayFacetsInDrawer]]has-facets-in-drawer facets-drawer-on-[[facetDrawerPosition]][[/displayFacetsInDrawer]]
    "
    [[#displayTileView]]wizzy-tile-view-level="[[tileViewLevel]]"
    [[/displayTileView]]
    >
    <div class="wizzy-search-summary-wrapper">[[#summary]] [[&summary]] [[/summary]]</div>

    <div class="wizzy-search-results-wrapper">
        [[#hasFacets]] [[#hasToDisplayFiltersAtTop]]
        <div class="wizzy-mobile-filter-button">
        [[/hasToDisplayFiltersAtTop]]
        <a
            href="#"
            class="wizzy-filters-mobile-entry [[^sort]]only-filters[[/sort]]"
            [[#hasToDisplayFiltersAtTop]]
            style="top:[[filtersButtonOffset]]px"
            [[/hasToDisplayFiltersAtTop]]
            >Filters <span class="wz-active-filters-mobile-count"></span>
        </a>
        [[#hasToDisplayFiltersAtTop]]
        </div>
        [[/hasToDisplayFiltersAtTop]] [[/hasFacets]]

        <div class="plp_left_side desktop">
            <div class="plp_sidebar_inner">
                <div class="list-menu__item facets__item mobile-facets__item fl_side_filter">
                    <a href="royal-canin-dog-food-cat-food" style="width:100%;">
                        <div for="Filter-sub_category-mobile-11" class="
                        facets__label mobile-facets__label
                        1  labelval_11 leftside_value 
                        ">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Royal_Canin_2f1d479b-3176-4454-9a99-872eba556c4d.png?v=1750831831" alt="">
                        <span>Royal Canin</span>
                        </div>
                    </a>
                </div>
            </div>
        </div>

        [[#hasLeftFacets]]
        <div class="wizzy-search-filters-left [[#layout]]wizzy-[[layout]][[/layout]]">
        <div class="wizzy-filters-bg"></div>
        <div class="wizzy-filters-close-btn"></div>
        <div class="wizzy-filters-header">
            <p class="header-title">Filters</p>
        </div>

        <div class="wizzy-search-filters-left-wrapper">
            
            [[#layout]]
            <div class="wizzy-facet-list-block">
            [[/layout]]

            [[#leftFacets]] [[&html]] [[/leftFacets]]

            [[#layout]]
            </div>
            [[/layout]]

            <div class="wizzy-search-filters-left-mobile-extra"></div>
            <!-- ending of wizzy-search-filters-left-mobile-extra -->

            [[#layout]]
            <div class="wizzy-mobile-filter-buttons">
            <div class="wizzy-filters-clear-button-block">
                [[#hasFilters]]
                    <a href="#" class="wizzy-filters-clear-all">Clear All</a>
                [[/hasFilters]]
            </div>
            <div class="wizzy-mobile-filter-buttons-divider"></div>
            <div class="wizzy-apply-all-button-block">
                <div class="wizzy-apply-all-button">Continue</div>
            </div>
            </div>
            [[/layout]]
        </div>
        </div>
        <!-- ending of wizzy-search-filters -->
        [[/hasLeftFacets]]

        <div class="wizzy-common-select-overlay" style="display: none;"></div>
        <div class="wizzy-sort-wrapper-in-filter">
        </div>

        <div class="wizzy-search-results-container">
        <div class="wizzy-search-filters-top">
            [[#displayFacetsInDrawer]]
            <div class="wizzy-search-filters-drawer">
            <div class="wizzy-search-filters-drawer-button">
                <a href="#" class="wizzy-filters-desktop-entry">
                <span class="wizzy-filters-button"></span>
                <span>Filters</span>
                </a>
            </div>
            </div>
            [[/displayFacetsInDrawer]]
            <div class="search-filters-top-wrapper">
            <div class="wizzy-search-filters-list-top">[[#topFacets]] [[&html]] [[/topFacets]]</div>
            <!-- ending of wizzy-search-filters-list-top -->

            
            <!-- ending of wizzy-search-sort-wrapper -->
            </div>
            <!-- ending of search-filters-top-wrapper -->
            <div class="wz-filters-list-top-wrapper">

            <div class="wz-filter-custom">

            

            [[#hasFacets]]
            [[#hasLeftFacets]]
            <div class="plp_top_rsidebar">
                <div class="col_fil_top" id="top_filter_plp">
                <div class="wizzy-search-filters-drawer-button filter-btn swiper-slide facet-slide">
                    <a href="#" class="wizzy-filters-desktop-entry">
                    
                    <span class="wizzy-filters-title">Filter</span>
                    
                    </a>
                </div>
                <div class="wizzy-search-filters-drawer-button sort swiper-slide facet-slide">
                    <div class="wizzy-search-sort-wrapper">[[#sort]] [[&sort]] [[/sort]]</div>
                    
                    </a>
                </div>
                <div class="swiper-container swiper-horizontal swiper-pointer-events">
                    <div class="swiper-wrapper">
                    
                    </div>
                    
                </div>
                
                </div>
            </div>

            <div class="plp_left_side mobile">
                <div class="plp_sidebar_inner">
                    <div class="list-menu__item facets__item mobile-facets__item fl_side_filter">
                        <a href="royal-canin-dog-food-cat-food" style="width:100%;">
                            <div for="Filter-sub_category-mobile-11" class="
                            facets__label mobile-facets__label
                            1  labelval_11 leftside_value 
                            ">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Royal_Canin_2f1d479b-3176-4454-9a99-872eba556c4d.png?v=1750831831" alt="">
                            <span>Royal Canin</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>

            [[/hasLeftFacets]]
            [[/hasFacets]]

            </div>
                 
            </div>

            <div class="filters-list-top-values-wrapper"></div>
            <!-- ending of filters-list-top-values-wrapper -->

            <div class="wizzy-selected-filters">[[&selectedFacets]]</div>
            <!-- ending of wizzy-selected-filters -->
        </div>
        <!-- ending of wizzy-search-filters -->

        <div class="wizzy-search-results">[[& products ]]</div>
        <!-- ending of wizzy-search-filters -->

        <div class="wizzy-search-pagination">[[& pagination ]]</div>
        </div>
        <!-- ending of wizzy-search-results -->
    </div>
    <!-- ending of wizzy-search-results-container -->
    </div>
    <!-- ending of wizzy-search-wrapper -->

    [[#addMoveToTopWidget]]
    <div class="wizzy-scroll-to-top-wrapper">
    <div class="wizzy-scroll-to-top-button"></div>
    <!-- ending of wizzy-scroll-to-top-button -->
    </div>
    <!-- ending of wizzy-scroll-to-top-wrapper -->
    [[/addMoveToTopWidget]]

</script><script type="text/template" id="wizzy-autocomplete-topproducts" wizzy-override="">
<div class="wizzy-autocomplete-top-products">
  <p class="top-products-title">[[topProductsTitle]]</p>
  <ul class="autocomplete-top-products">
    [[#products]]

    
    <li
      class="
        grid__item wizzy-result-product wizzy-product-[[id]]
        [[#groupId]]has-variations wizzy-group-product-[[groupId]][[/groupId]]
      "
      style="position:relative;"
      itemprop="itemListElement"
      itemscope=""
      itemtype="https://schema.org/ListItem"
      data-gatitle="[[name]]"
      data-gaid="7934262116414"
      data-gaurl="[[&url]]"
      data-gaprice="[[sellingPrice]]"
      title="[[& name ]]"
      data-id="[[id]]"
      data-groupId="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]"
      data-gavaraint="XS"
      data-gatype="Harness"
      data-gavendor="[[brand]]"
      data-gastock="YES"
      data-gaindex="1"
      data-gadiscount="0.0"
    >
      <span class="CLS_item_span" style="display:none !important;" data-price="1199" data-ltytype="HPC"></span>

      <!-- <meta itemprop="position" content="1"> -->

      
      <meta itemprop="name" content="HPC Scribble Dribble Adjustable Harness For Dog - Blue">

      <div class="hw_deal_single">
        <div class="hw_product_box">
          <a href="[[&url]]">
            <div class="hw_product_box_img">
              <img
                srcset="[[&mainImage]]"
                src="[[&mainImage]];width=533"
                alt="[[name]]"
                class="motion-reduce"
              >
              <div class="hw_product_review"></div>
            </div>
          </a>
        </div>
      </div>
      <div class="hw_proddesc pro_id_[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
        <div class="hw_prod_inner">
          <div class="hw_proddesc_inner">
            <div class="hw_protitle">
              <a href="[[&url]]">
                <p>[[name]]</p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <a href="[[& url]]" class="autocomplete-link">
        <span class="autocomplete-product-wrapper"></span>
      </a>
      
    </li>
    <!-- ending of topproduct-item -->

    [[/products]]
  </ul>
  <!-- ending of autocomplete-top-products -->

  

  [[^isForDefault]]
  <div class="autocomplete-top-products-view-more">
    <button type="button" class="btn btn--small wizzy-autocomplete-top-products-view-more">
      View all results for&nbsp;
      
    </button>
  </div>
  [[/isForDefault]]
</div>


<!-- ending of top-products -->
</script><script type="text/template" id="wizzy-autocomplete-suggestions">
    <div class="wizzy-autocomplete-suggestions">
        [[#displayNoResults]]
        [[#isForEmptyResult]]
          <div class="wizzy-autocomplete-no-results-wrapper">
            [[#query]] 
              <span class="no-results-default-message">Sorry, nothing found for <strong>"[[query]]"</strong>.</span> 
            [[/query]]
            [[#noResultsText]]
              <span class="no-results-custom-message">[[noResultsText]]</span>
            [[/noResultsText]]
          </div>
        [[/isForEmptyResult]]
        [[/displayNoResults]]
        [[#hasSuggestions]]
        <ul class="autocomplete-suggestions-list [[#isForDefault]]default-autocomplete[[/isForDefault]][[^isForDefault]]regular-autocomplete[[/isForDefault]]">
            [[#suggestions]]
            [[#isHead]]
            [[#label]]
            <li class="autocomplete-item-head" data-index="[[index]]">
                [[&label]]
                [[#isRecentSearchHead]]
                [[#isForDefault]]
                    <a class="wizzy-recent-search-clear-all">Clear all</a>
                [[/isForDefault]]
                [[/isRecentSearchHead]]
            </li><!-- ending of autocomplete-item-head -->
            [[/label]]
            [[/isHead]]
            [[^isHead]]
            <li class="autocomplete-item [[#isRecentSearch]] recent-search [[/isRecentSearch]]">
                <a data-selectable="true" data-searchterm="[[&searchTerm]]" href="#"
                   class="autocomplete-link"
                   data-index="[[index]]">


                    [[#isTrendingSearch]]
                        <span class='wizzy-trending-search-icon'> </span>
                    [[/isTrendingSearch]]
                    [[#isRecentSearch]]
                    
                    [[/isRecentSearch]]
                    [[#isForDefault]]
                    [[^isTrendingSearch]]
                    [[^isRecentSearch]]
                    <div class="wz-trending-svg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="9" viewBox="0 0 15 9" fill="none">
                            <path d="M0.729919 8.0292L5.10948 3.64963L8.02919 6.56934L13.8686 0.729927" stroke="#0F0F0F" stroke-width="1.45985" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8.75909 0.72993H13.8686V5.83942" stroke="#0F0F0F" stroke-width="1.45985" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    [[/isRecentSearch]]
                    [[/isTrendingSearch]]
                    [[/isForDefault]]

                    [[^isForDefault]]
                    <div class="wz-searchIcon-svg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#979797" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M20.9984 20.9984L16.6484 16.6484" stroke="#979797" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    [[/isForDefault]]

                    
                    <span class='wizzy-autocomplete-label [[#isRecentSearch]] recent-search [[/isRecentSearch]]'> [[&label]] </span>
                    [[#isRecentSearch]]
                        <span class='wizzy-recent-search-icon'> </span>
                        <span class='wizzy-recent-search-clear-icon'> </span>
                        
                    [[/isRecentSearch]]
                    [[#hasLabelPath]]
                    <ul class="autocomplete-item-path">
                        <li>in</li>
                        [[#labelPath]]
                        <li>[[&label]]</li>
                        [[/labelPath]]
                    </ul>
                    [[/hasLabelPath]]
                    [[^isRecentSearch]]
                        <span class="autocomplete-text-wrapper"></span>
                    [[/isRecentSearch]]
                </a><!-- ending of autocomplete-link -->
            </li><!-- ending of autocomplete-item -->
            [[/isHead]]
            [[/suggestions]]
        </ul>
        [[/hasSuggestions]]
        [[#isForDefault]]
        
         <div class="wz-shop-by-store-banner">
            <div class="wz-shop-by-store-wrapper">
                <p class="shop-by-store-text">Shop by Store</p>
                <div class="wz-shop-by-store-list">
                    <a href="/collections/dog-products" class="wz-store-item">
                        <div class="wz-store-content">
                            <h4 class="wz-store-text">Dogs Store</h4>
                            <div class="wz-store-svg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <circle cx="8" cy="8" r="8" fill="#151515"/>
                                    <path d="M3.63635 7.5C3.36021 7.5 3.13635 7.72386 3.13635 8C3.13635 8.27614 3.36021 8.5 3.63635 8.5V8V7.5ZM12.179 8.35355C12.3743 8.15829 12.3743 7.84171 12.179 7.64645L8.99702 4.46447C8.80176 4.2692 8.48517 4.2692 8.28991 4.46447C8.09465 4.65973 8.09465 4.97631 8.28991 5.17157L11.1183 8L8.28991 10.8284C8.09465 11.0237 8.09465 11.3403 8.28991 11.5355C8.48517 11.7308 8.80176 11.7308 8.99702 11.5355L12.179 8.35355ZM3.63635 8V8.5H11.8254V8V7.5H3.63635V8Z" fill="white"/>
                                </svg>
                            </div>
                        </div>
                        <div class="wz-store-image">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/dog_a75962df-57e3-4d18-aee8-60d71342d4f8.png?v=1775133528" alt="Dog Food" loading="lazy">
                        </div>
                    </a>
                    <a href="/collections/cat-products" class="wz-store-item">
                        <div class="wz-store-content">
                            <h4 class="wz-store-text">Cats Store</h4>
                            <div class="wz-store-svg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <circle cx="8" cy="8" r="8" fill="#151515"/>
                                    <path d="M3.63635 7.5C3.36021 7.5 3.13635 7.72386 3.13635 8C3.13635 8.27614 3.36021 8.5 3.63635 8.5V8V7.5ZM12.179 8.35355C12.3743 8.15829 12.3743 7.84171 12.179 7.64645L8.99702 4.46447C8.80176 4.2692 8.48517 4.2692 8.28991 4.46447C8.09465 4.65973 8.09465 4.97631 8.28991 5.17157L11.1183 8L8.28991 10.8284C8.09465 11.0237 8.09465 11.3403 8.28991 11.5355C8.48517 11.7308 8.80176 11.7308 8.99702 11.5355L12.179 8.35355ZM3.63635 8V8.5H11.8254V8V7.5H3.63635V8Z" fill="white"/>
                                </svg>
                            </div>
                        </div>
                        <div class="wz-store-image">
                            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_abf6e3f3-7240-4f27-a196-799f6c27b59f.png?v=1775133499" alt="Cat Food" loading="lazy">
                        </div>
                    </a>
                </div>
            </div>
        </div>
        <div class="wz-popular-brands-banner">
            <div class="wz-popular-brands-wrapper">
                <p class="popular-brand-text">Popular Brands</p>
                <div class="wz-popular-brands-list">
                    <a href="/collections/heads-up-for-tails" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/HPC_9f6e1f53-b5ba-4371-9d60-f280d7ca73ff.png?v=1775133499" alt="HPC" loading="lazy">
                        HPC
                    </a>
                    <a href="/collections/royal-canin-dog-food-cat-food" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Royal_Canin_465a6067-ac86-4b6b-8217-a9c767fb63a2.png?v=1775133498" alt="Royal Canin" loading="lazy">
                        Royal Canin
                    </a>
                    <a href="/collections/farmina" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Farmina_d897ead4-204f-4c6f-9096-16c68cc4612a.png?v=1775133499" alt="Farmina" loading="lazy">
                        Farmina
                    </a>
                    <a href="/collections/saras" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Sara_s_408ed8aa-48e6-4b11-983f-7ef4206f40f4.png?v=1775133499" alt="Sara's" loading="lazy">
                        Sara's
                    </a>
                    <a href="/collections/sheba" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Sheba_853c4193-cd2f-4de6-a78c-46ca269327d6.png?v=1775133499" alt="Sheba" loading="lazy">
                        Sheba
                    </a>
                    <a href="/collections/pedigree" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Pedigree_3d0566a8-44a1-49d2-804a-d8eb760167bf.png?v=1775133499" alt="Pedigree" loading="lazy">
                        Pedigree
                    </a>
                    <a href="/collections/whiskas" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Whiskas_f551e0e4-d3da-4dcd-8c2c-7d95bc0f6b71.png?v=1775133499" alt="Whiskas" loading="lazy">
                        Whiskas
                    </a>
                    <a href="/collections/orijen-dog-food-cat-food" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/orijen_32f943a0-9bab-4912-82a8-861891c106fe.png?v=1775133499" alt="Orijen" loading="lazy">
                        Orijen
                    </a>
                    <a href="/collections/hearty-dog-food" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Hearty_ed9d9107-4e3c-4f6d-9536-29ec206f2cf8.png?v=1775133499" alt="Hearty" loading="lazy">
                        Hearty
                    </a>
                    <a href="/collections/meowsi" class="wz-brand-item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Meowsi_0d639c1e-da25-4276-97d8-54dfdfec1377.png?v=1775133499" alt="Meowsi" loading="lazy">
                        Meowsi
                    </a>
                </div>
            </div>
        </div>
       
        [[/isForDefault]]
    </div><!-- ending of autocomplete-suggestions -->
</script><script type="text/template" id="wizzy-facet-block" wizzy-override="">
    <div class="wizzy-filters-facet-block
facet-block-[[ divKey ]]
facet-block-[[#isLeft]]left [[#leftFacetCollapsible]]collapsible[[/leftFacetCollapsible]]
[[#leftDefaultCollapsed]][[^isSelected]]collapsed[[/isSelected]][[/leftDefaultCollapsed]]
[[#firstLeftDefaultOpened]]first-opened[[/firstLeftDefaultOpened]][[/isLeft]][[^isLeft]]top[[/isLeft]]"
         data-key="[[ key ]]" [[#parentKey]]data-parentKey="[[parentKey]]" [[/parentKey]]>
    <div class="wizzy-facet-head facet-head-[[divKey]]" title="[[& title ]]">
        <span class="facet-head-title">
            [[& title ]]
        </span>
        <span class="wz-active-facets"></span>
        <span class="facet-head-right">

        </span>
    </div>
    <div class="wizzy-facet-body facet-body-[[divKey]]">
        <div class="facet-search-wrapper">
            <input type="text" class="facet-head-search-input" placeholder="Search [[ title ]]" />
            [[#withSearch]]
            <div class="facet-head-search">
                <a href="#" class="facet-head-search-icon" title="Search [[ title ]]"></a>
            </div>
            [[/withSearch]]
        </div>

        <ul class="wizzy-facet-list">
            [[#items]]
            [[&html]]
            [[/items]]
        </ul>
    </div>
    <button class="toggle-button" onclick="toggleItems(this)">View More [[ title ]]</button>
    </div>
</script><script type="text/template" id="wizzy-facet-item-common" wizzy-override="">
    <li class="wizzy-facet-list-item [[#isSwatch]]facet-has-swatch[[/isSwatch]] [[#isSelected]]active[[/isSelected]]"
        data-key="[[ key ]]" data-term="[[& label ]]" title="[[& label ]]">
    <span class="wizzy-facet-list-item-label">
    <span class="wizzy-facet-list-item-checkbox">
        <input type="checkbox" class="wizzy-facet-list-item-checkbox-input" [[#isSelected]]checked[[/isSelected]] />
        <div class="checkbox-indicator"></div>
    </span>


    [[#isSwatch]]
    <span class="wizzy-facet-item-swatch-wrapper [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
        [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]">
        <span class="wizzy-facet-item-swatch [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
            [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]"
            style="[[#isVisualSwatch]][[#isURLSwatch]]background-image:url([[swatchValue]]);[[/isURLSwatch]]
                [[^isURLSwatch]]background-color:[[swatchValue]];[[/isURLSwatch]][[/isVisualSwatch]]">
            [[#value]]
                <span class="wizzy-facet-swatch-individual-value">[[value]]</span>
            [[/value]]
            [[^isVisualSwatch]]
                <span class="wizzy-facet-swatch-value">[[swatchValue]]</span>
            [[/isVisualSwatch]]
        </span>
    </span>
    [[/isSwatch]]


    <span class="facet-item-label-value">[[& label ]]</span>
    </span>
        <span class="wizzy-facet-list-item-count">
    ([[ count ]])
    </span>
    </li>
</script><script type="text/template" id="wizzy-search-summary" wizzy-override="">
    <div class="wizzy-search-summary-container">
        [[#query]]
        [[#total]]
        <p class="wizzy-summary-head">[[ total ]] Results found for <strong>"[[query]]"</strong></p>
        [[/total]]
        [[/query]]
    </div>
</script><script type="text/template" id="wizzy-search-empty-results" wizzy-override="">
    <div class="wizzy-search-empty-results-wrapper wizzy-suggestions">
        
        <div class="wizzy-empty-results-icon"></div>
        <div class="wizzy-empty-results-content">
            <h2>[[ title ]] '[[#query]][[query]][[/query]]'</h2>

            <div class="search-pform">
                <p> But love is still waiting to be found… in animal shelters across the country. </p>
                <p> Visit <a href="https://petadoption.headsupfortails.com/" target="_blank" rel="noopener noreferrer"> petadoption.headsupfortails.com </a> to adopt joy today! 
                </p>
            </div>

            
        </div>
        <div class="wizzy-search-wrapper">
            <div class="wizzy-search-results-wrapper">
                <div class="wizzy-search-results-container">    
                    [[#subTitle]]
                    <div class="wizzy-empty-results-title">[[subTitle]]</div>
                    [[/subTitle]]
                    <div class="wizzy-search-results">
                        <ul class="wizzy-search-results-list">
                            [[#suggestions]]
                            [[& html]]
                            [[/suggestions]]
                        </ul><!-- ending of wizzy-search-results-list -->
                    </div>
                </div>
            </div>
        </div>
    </div>

</script><script type="text/template" id="wizzy-common-select" wizzy-override="">
    <div class="wizzy-common-select-wrapper">
        <div class="wizzy-common-select-container">
            <div class="wizzy-common-select-overlay"></div>
            <div class="wizzy-search-sort-header">
                <span>Sort By</span>
                <button type="button" class="close-sort">×</button> 
            </div>
            <div class="wizzy-common-select-selector">
            <span class="wizzy-common-select-label">
                [[#label]]
                [[&label]]
                [[/label]]
            </span>
                <span class="wizzy-common-select-selectedItem">
                [[&selectedItem]]
            </span>
            </div>

            <div class="wizzy-common-select-options">
                [[#items]]
                <div class="wizzy-common-select-option [[#isSelected]]selected[[/isSelected]]" title="[[&label]]">
                    [[&label]]
                </div>
                [[/items]]
            </div>
        </div>
    </div>
</script><form class="form minisearch" id="search_mini_form" action="/pages/search" method="get">
  <div class="wizzy-search-form-wrapper mf-initial " data-was-processed="true">
    <div class="wizzy-search-form-mobile-wrapper mf-initial" data-was-processed="true"></div>
    <div class="wizzy-search-form mf-initial" data-was-processed="true">
      <div href="#" class="wizzy-search-back">
        <span class="wizzy-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M7.37295 12.7501L12.5422 17.9193C12.6909 18.068 12.7643 18.242 12.7625 18.4413C12.7605 18.6406 12.682 18.8179 12.527 18.9731C12.3718 19.1179 12.1961 19.1929 12 19.1981C11.8038 19.2032 11.6281 19.1282 11.473 18.9731L5.1327 12.6328C5.03904 12.5391 4.97304 12.4404 4.9347 12.3366C4.8962 12.2327 4.87695 12.1206 4.87695 12.0001C4.87695 11.8796 4.8962 11.7674 4.9347 11.6636C4.97304 11.5597 5.03904 11.461 5.1327 11.3673L11.473 5.02705C11.6115 4.88855 11.783 4.81772 11.9875 4.81455C12.192 4.81139 12.3718 4.88222 12.527 5.02705C12.682 5.18222 12.7595 5.36039 12.7595 5.56155C12.7595 5.76289 12.682 5.94114 12.527 6.0963L7.37295 11.2501H18.75C18.9628 11.2501 19.141 11.3219 19.2845 11.4656C19.4281 11.6091 19.5 11.7872 19.5 12.0001C19.5 12.2129 19.4281 12.3911 19.2845 12.5346C19.141 12.6782 18.9628 12.7501 18.75 12.7501H7.37295Z" fill="black"></path>
          </svg>
        </span>
      </div>
      <div class="wizzy-search-input-inner">
        <label for="search" style="display: none;"></label>
        <input id="searchInput" type="text" name="q" placeholder="Search here..." class="input-text search-query" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" style="display: inline-block;">
        
      </div>
    </div>
  </div>
</form><style>
  .wizzyMobileTapped form#search_mini_form {
    display: block !important;
  }
  form#search_mini_form {
    display: none;
  }

  @media (max-width: 1024px) {
    #search_mini_form {
      touch-action: none;
      overscroll-behavior: none;
      overflow: hidden;
    }

    /* Drawer layout tracks body.wizzyMobileTapped (Wizzy) — not only wrapper.mobileTapped, which may be missing. */
    body.wizzyMobileTapped .wizzy-search-form-wrapper .wizzy-search-form-mobile-wrapper,
    .wizzy-search-form-wrapper.mobileTapped .wizzy-search-form-mobile-wrapper {
      background: #fff;
      display: block !important;
    }


    .wizzy-search-form-wrapper.mobileTapped .wizzy-search-form-mobile-wrapper {
        background: #f7f7f7;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 100000;
    }

    /*
      Whole wrapper slides in from the right (wizzy-search-drawer-open on wrapper; wizzyCustom.js uses body.wizzyMobileTapped).
    */
    body.wizzyMobileTapped .wizzy-search-form-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      max-width: 100vw;
      z-index: 100002;
      display: flex;
      flex-direction: column;
      background: #fff;
      box-sizing: border-box;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      transform: translateX(100%);
      transition: transform 0.35s ease-out;
      will-change: transform;
    }

    body.wizzyMobileTapped .wizzy-search-form-wrapper.wizzy-search-drawer-open {
      transform: translateX(0);
    }

    .wizzy-search-form-wrapper .wizzy-search-form,
    .wizzy-search-form-wrapper .wizzy-search-form-mobile-wrapper {
      transform: none;
      transition: none;
    }

    body.wizzyMobileTapped .wizzy-search-form-wrapper .wizzy-search-form,
    .wizzy-search-form-wrapper.mobileTapped .wizzy-search-form {
      display: table;
      width: 100%;
      line-height: 0;
      padding: 10px 15px 10px 0;
      background: transparent;
      float: left;
      position: fixed;
      height: 53px;
      left: 0;
      top: 0;
      z-index: 100002;
    }

    body.wizzyMobileTapped .wizzy-search-form-wrapper .wizzy-search-back,
    .wizzy-search-form-wrapper.mobileTapped .wizzy-search-back {
      position: relative;
      display: table-cell;
      padding: 12px;
      vertical-align: middle;
      width: 32px;
    }

    .wizzy-search-form-wrapper .wizzy-search-input-inner {
      display: flex;
    }

    .wizzy-search-form-wrapper .input-text {
      height: 48px !important;
      font-size: 16px;
      outline: none;
      padding: 16px !important;
      letter-spacing: -0.2px;
      text-align: left;
      display: table-cell;
      width: 100%;
      margin-top: 0;
      position: unset;
      line-height: normal;
      font-family: inherit;
      border-radius: 8px;
      border: 1px solid #E7E7E7 !important;
      background: #fff;
      
      background-repeat: no-repeat;
      background-size: 16px;
      background-position: center left 14px;
      font-size: 16px !important;
    }
  }
</style><script type="text/javascript" src="//headsupfortails.com/cdn/shop/t/937/assets/wizzyFrontend-bkp2.js?v=128213396200400594831782735767" defer=""></script><script>
  

   let lastScrollTop = 0;
    function handleScroll() {
        const currentScrollTop = \$(window).scrollTop();
        if (currentScrollTop >= 100) {
            \$(".wz-filters-list-top-wrapper").addClass("fixedplp_top_rsidebar");
            \$("body").addClass("wz-scroll");
        } else {
            \$(".wz-filters-list-top-wrapper").removeClass("fixedplp_top_rsidebar");
            \$("body").removeClass("wz-scroll");
        }
        
        if (currentScrollTop < lastScrollTop && currentScrollTop > 200) {
            \$(".wz-filters-list-top-wrapper").addClass("filter_menu_top");
        } else {
            \$(".wz-filters-list-top-wrapper").removeClass("filter_menu_top");
        }
        lastScrollTop = currentScrollTop;
    }


    \$(window).on("scroll", handleScroll);
</script><script type="text/javascript"> 

  // Function to toggle the visibility of items inside each facet block
  function toggleItems(button) {
      button.classList.toggle('active');

      const facetBlock = button.closest('.wizzy-filters-facet-block');

      const facetTitle = facetBlock.querySelector(".wizzy-facet-head").getAttribute("title");
      
      const facetList = facetBlock.querySelector('.wizzy-facet-list');
      
      const listItems = facetList.querySelectorAll('li');
      
      const itemsToShow = 6; // You can adjust this based on your layout (approx 2 rows worth)
      
      const isExpanded = button.textContent === \`View Less \${facetTitle}\`;

      if (isExpanded) {
          for (let i = 0; i < listItems.length; i++) {
              if (i < itemsToShow) {
                  listItems[i].style.display = 'block'; // Show
              } else {
                  listItems[i].style.display = 'none'; // Hide
              }
          }
          button.textContent = \`View More \${facetTitle}\`;
      } else {
          for (let i = 0; i < listItems.length; i++) {
              listItems[i].style.display = 'block'; // Show
          }
          button.textContent = \`View Less \${facetTitle}\`;
      }
  }

</script><script type="text/javascript"> 
    window.addEventListener("onWizzyScriptLoaded", function(e) {
        const removeHost = (url) => url.replace(/^https?:\\/\\/[^\\/]+/, "");
        var HPE_source_page_url = "/";
        var HPE_previous_page_url = "/";
        //var HPE_platform = "Desktop";
        var HPE_user_id = "NA";  // Need to discuss for Guest user
        var HPE_customer_type = "NA"; // Need to discuss for Guest user
        var HPE_is_new_user = "NA"; // Need to discuss for Guest user
        var login_status = "no";
        var hashed_phone = "NA";
        var PageCurrentUrl = \$(location).attr('href');

        if (window.matchMedia("(max-width: 768px)").matches) {
            var HPE_platform = "M-Web";
            var CatePageType = "Category Page";
        } else {
            var HPE_platform = "D-Web";
        
            var CatePageType = "Home Page";
            
            
        }

        

        var referrer = document.referrer || window.location.href; // Use current URL if no referrer
        if (!sessionStorage.getItem("referrerURL")) {
            sessionStorage.setItem("referrerURL", referrer);
            HPE_source_page_url = referrer;
            HPE_previous_page_url = referrer;   
        }else{
            var storedReferrer = sessionStorage.getItem("referrerURL");
            HPE_source_page_url = storedReferrer;
            HPE_previous_page_url = referrer;
        }
        const cleanURL = (url) => "/" + new URL(url).pathname.replace(/^\\/+/, "").split("?")[0];
        
        function formatToTwoDecimals(CLS_discount) {
            return parseFloat(Number(CLS_discount).toFixed(2));
        }

        function getGAEventItems(products) {
            var items = [];
            products.forEach((p, idx) => {
                var item = {
                    item_id: p.id,
                    item_name: p.name,
                    in_stock: p.inStock ? "YES" : "NO",
                    affiliation: "NA",
                    coupon: "NA",
                    discount: p.discountPercentage,
                    index: idx,
                    item_brand: p.brand,
                    item_category: p.type || "NA",
                    item_category2: "NA",
                    item_category3: "NA",
                    item_category4: "NA",
                    item_category5: "NA",
                    item_list_id: "",
                    item_list_name: "",
                    item_variant: p.name,
                    location_id: "NA",
                    price: p.sellingPrice,
                    quantity: 1
                };
                items.push(item);
            });
            return items;
        }


        function fetchProductDetails(productHandle, productPrice, productCid, productCtitle, productQty, productVariant, eventPageType, CLSE_comparePriceFinal) {
            \$.ajax({
                url: '/products/' + productHandle + '.js',
                method: 'GET',
                dataType: 'json',
                success: function(productData) {
          
                    if (CLSE_comparePriceFinal > productPrice ){
                        var PDP_eventDiscount = CLSE_comparePriceFinal - productPrice;
                    }else{
                        var PDP_eventDiscount = 0;
                    }
                    //GA event 
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({ 
                        'event': "add_to_cart",
                        'description': "add_to_cart event",
                        'previous_page_url': removeHost(HPE_previous_page_url),
                        'source_page_url': HPE_source_page_url,
                        'destination_page_url': productData.url, // Need to discuss
                        'page_type': eventPageType,
                        'platform': HPE_platform,
                        'user_id': HPE_user_id,
                        'customer_type': HPE_customer_type,
                        'is_new_user': HPE_is_new_user,
                        'login_status':login_status,
                        'click_text':'Add',
                        'atc_type':"Primary",
                        'ecommerce': {
                            'currency':"INR",
                            'value':formatToTwoDecimals(productPrice), // Need to discuss ???
                            'items': [{
                                'item_id': productData.id,
                                'item_name': productData.title,
                                'in_stock': "YES",
                                'affiliation': "HPC", // Need to discuss
                                'coupon': "NA", // Need to discuss
                                'discount': formatToTwoDecimals(PDP_eventDiscount), // Need to discuss
                                'index': 1,
                                'item_brand': productData.vendor,
                                'item_category': productData.type,
                                'item_category2': "NA",
                                'item_category3': "NA",
                                'item_category4': "NA",
                                'item_category5': "NA",
                                'item_list_id': productCid, // Need to discuss ??
                                'item_list_name': productCtitle, // Need to discuss ??
                                'item_variant': productVariant,
                                'location_id': "NA", // Need to discuss
                                'price': formatToTwoDecimals(productPrice),
                                'quantity':productQty
                            }]
                        }
                    });
                    fetchCartDetails();
                    // GA event ends 
                }
            })    
        }

        function fetchCartDetails() {
            setTimeout(function() {
                fetch('/cart.js')
                .then(response => response.json())
                .then(cart => {
                    var cartItems = [];
                    // Iterate over each cart item using \$.each
                    var cartTotalPrice = cart.total_price / 100;
                    \$.each(cart.items, function(index, item) {
      
                        var productName = item.product_title;
                        var productCartId = item.product_id;
                        var productQuantity = item.quantity;
                        var productVendor = item.vendor;
                        var productType = item.product_type;
                        //var selectedVariant = item.variant_title;
                        if(item.variant_title == null){
                        var selectedVariant = "Default Title";
                        }else{
                        var selectedVariant = item.variant_title;
                        }
                        var productPrice = item.price / 100;
                    
                        var product = {
                            'item_id': productCartId,
                            'item_name': productName,
                            'in_stock': "YES",
                            'affiliation': "NA", // Need to discuss
                            'coupon': "NA", // Need to discuss
                            'discount': 0, // Need to discuss
                            'index': index+1,
                            'item_brand': productVendor,
                            'item_category': productType,
                            'item_category2': "NA",
                            'item_category3': "NA",
                            'item_category4': "NA",
                            'item_category5': "NA",
                            'item_list_id': "NA", // Need to discuss
                            'item_list_name': "NA", // Need to discuss 
                            'item_variant': selectedVariant,
                            'location_id': "NA", // Need to discuss
                            'price': productPrice,
                            'quantity':productQuantity
                        };
                        cartItems.push(product);
                    });
                    // GA event code 
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({ 
                        'event': "view_cart",
                        'description': "view_cart event",
                        'previous_page_url': removeHost(HPE_previous_page_url),
                        'source_page_url': HPE_source_page_url,
                        'destination_page_url': removeHost(PageCurrentUrl), // Need to discuss
                        'page_type': "Cart Page",
                        'platform': HPE_platform,
                        'user_id': HPE_user_id,
                        'customer_type': HPE_customer_type,
                        'is_new_user': HPE_is_new_user,
                        'login_status': login_status,
                        'is_reorder':'NA', // Need to discuss
                        'type_of_reorder':'NA', // Need to discuss
                        'contribution_amt':'NA', // Need to discuss
                        'click_text':'NA',
                        'ecommerce': {
                            'currency':"INR",
                            'value':cartTotalPrice, // Need to discuss
                                'items': cartItems
                        }
                    });
                    //GA event code ends
                });
            }, 1500);
        }

        \$(document).on("submit",".wizzy-search-results-list .CLS_NewATCWidget product-form form", function(){
                    
            var CLSE_price = \$(this).parents('.CLS_NewATCWidget').find('.hw_productPrice').text();
            var CLSE_finalPrice =  parseFloat(CLSE_price.replace(/[^\\d.]/g, ''));
            
            if (\$(this).parents('.CLS_NewATCWidget').find('.hw_compare_price').length){
                var CLSE_comparePrice = \$(this).parents('.CLS_NewATCWidget').find('.hw_compare_price').text();
                var CLSE_comparePriceFinal = parseFloat(CLSE_comparePrice.replace(/[^\\d.]/g, ''));
            }else{
                var CLSE_comparePriceFinal = CLSE_finalPrice;
            }

            var CLSE_collectionHandle = \$(this).find('.CLS_GAdata').attr('data-chandle');
            var CLSE_collectionId = \$(this).find('.CLS_GAdata').attr('data-cid');
            var CLSE_collectionTitle = \$(this).find('.CLS_GAdata').attr('data-ctitle');
            var CLSE_options = \$(this).find('.CLS_GAdata').attr('data-coptions');
            var CLSE_qty = \$(this).find('.CLS_GAdata').attr('data-cqty');

            if(CLSE_options == 2){
            var Event_selectedValues = [];
                // Find all checked radio buttons inside 'variant-radios' and get their values
                \$(this).parents('.CLS_NewATCWidget').find(".CLS_optionsItems button.activeBox").each(function() {
                    Event_selectedValues.push(\$(this).attr('data-variant-text'));
                });
                // Convert array to string
                var EventselectedValuesString = Event_selectedValues.join(", ");
            }else{
                var EventselectedValuesString = "Default Title";
            }

            fetchProductDetails(CLSE_collectionHandle, CLSE_finalPrice, CLSE_collectionId, CLSE_collectionTitle, CLSE_qty, EventselectedValuesString, 'Search Results Page', CLSE_comparePriceFinal);
        });


        function wizzySyncSearchWishlistHearts() {
            if (typeof updateWishlistUI !== "function") return;
            updateWishlistUI(".wizzy-search-results-list");
            
        }

        window.wizzyConfig.events.registerEvent(
            window.wizzyConfig.events.allowedEvents.VIEW_RENDERED,
            function (data) {

                wizzySyncSearchWishlistHearts();

                if((data.data.api === "search" || (data.data.api === "filter" && data?.data?.response?.payload?.filters?.type === "DEFAULT")) && data?.data?.response?.payload?.result.length > 0) {
                    window.dataLayer = window.dataLayer || [];
                    products = data?.data?.response?.payload?.result;
                    window.dataLayer.push({
                        'event': "view_item_list",
                        'description': "View item list tracking",
                        'previous_page_url': removeHost(HPE_previous_page_url),
                        'source_page_url': HPE_source_page_url,
                        'destination_page_url': "", // Need to discuss
                        'page_type': "Search Result Page",
                        'platform': HPE_platform,
                        'user_id': HPE_user_id,
                        'customer_type': HPE_customer_type,
                        'login_status':login_status,
                        'is_new_user': HPE_is_new_user,
                        'ecommerce': {
                            'item_list_id': "",
                            'item_list_name': data?.data?.response?.payload?.filters?.q,
                            'items': getGAEventItems(products)
                        }
                    });
                }

                \$(document).on('click', '.wizzy-search-results-list .wizzy-result-product', function(e){
                    if (\$(e.target).closest('.PLP_wislist').length) return;
                    var Sitem_title = \$(this).attr('data-gatitle');
                    var Sitem_id = \$(this).attr('data-gaid');
                    var Sitem_url = \$(this).attr('data-gaurl');
                    var Sitem_price = \$(this).attr('data-gaprice');
                    var Sitem_variant = \$(this).attr('data-gavaraint');
                    var Sitem_type = \$(this).attr('data-gatype');
                    var Sitem_stock = \$(this).attr('data-gastock');
                    var Sitem_index = \$(this).attr('data-gaindex');
                    var Sitem_discount = \$(this).attr('data-gadiscount');
                    var Sitem_vendor = \$(this).attr('data-gavendor');   

                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({
                        'event': "select_item",
                        'description': "select_item view event",
                        'previous_page_url': removeHost(HPE_previous_page_url),
                        'source_page_url': HPE_source_page_url,
                        'destination_page_url': Sitem_url, // Need to discuss
                        'page_type': "Search Result Page",
                        'platform': HPE_platform,
                        'user_id': HPE_user_id,
                        'customer_type': HPE_customer_type,
                        'is_new_user': HPE_is_new_user,
                        'login_status':login_status,
                        'click_text':'NA',
                        'ecommerce': {
                            'currency':"INR",
                            'value': Sitem_price, // Need to discuss
                            'item_list_id': "", // Need to discuss
                            'item_list_name': data?.data?.response?.payload?.filters?.q, // Need to discuss 
                            'items': [{
                                    'item_id': Sitem_id,
                                    'item_name': Sitem_title,
                                    'in_stock': Sitem_stock,
                                    'affiliation': "NA", // Need to discuss
                                    'coupon': "NA", // Need to discuss
                                    'discount': Sitem_discount, // Need to discuss
                                    'index': Sitem_index,
                                    'item_brand': Sitem_vendor,
                                    'item_category': Sitem_type,
                                    'item_category2': "NA",
                                    'item_category3': "NA",
                                    'item_category4': "NA",
                                    'item_category5': "NA",
                                    'item_list_id': "NA", // Need to discuss
                                    'item_list_name': data?.data?.response?.payload?.filters?.q, // Need to discuss 
                                    'item_variant': Sitem_variant,
                                    'location_id': "NA", // Need to discuss
                                    'price': Sitem_price,
                                    'quantity':1 // This should be one 
                            }]
                        }
                    });
                })
                
            return data;
        });
    });
</script><link href="//headsupfortails.com/cdn/shop/t/937/assets/wizzyCustom.css?v=65073487949243603181782735767" rel="stylesheet" type="text/css" media="all"><script type="text/javascript">
      
        var mid = '9120';
      
      </script><div id="shopify-block-AMTd1UUtMbUMrb2ZQT__14254450603262595132" class="shopify-block shopify-app-block"><!-- Wizzy Code Starts --><!-- BEGIN app snippet: wizzy_body_end_wrapper --><div class="wizzy-body-end-wrapper"></div><!-- END app snippet --><!-- BEGIN app snippet: wizzy_theme_templates -->
    <!-- BEGIN app snippet: wizzy_mustache_templates_default --><script type="text/template" id="wizzy-autocomplete-topproducts">
    <div class="wizzy-autocomplete-top-products">
        [[#displayNoResults]]
        [[#isForEmptyResult]]
          <div class="wizzy-autocomplete-no-results-wrapper">
            [[#query]] 
              <span class="no-results-default-message">Sorry, nothing found for <strong>"[[query]]"</strong>.</span> 
            [[/query]]
            [[#noResultsText]]
              <span class="no-results-custom-message">[[noResultsText]]</span>
            [[/noResultsText]]
          </div>
        [[/isForEmptyResult]]
        [[/displayNoResults]]
  
        [[#topProductsTitle]]
          <p class="top-products-title">[[topProductsTitle]]</p>
        [[/topProductsTitle]]
        <ul class="autocomplete-top-products">
            [[#products]]
            [[^isBanner]]

            <li class="topproduct-item" title="[[& name ]]" data-id="[[id]]"
                data-groupId="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">
            <a href="[[&url]]" class="topproduct-item-link">
                <div class="topproduct-item-image">
                    <img src="[[ mainImage ]]" class="topproduct-image" loading="lazy" />
                </div><!-- ending of topproduct-item-image -->
                <div class="topproduct-item-image hover-image">
                    [[#hoverImage]]
                    <img src="[[ hoverImage ]]" class="topproduct-image" loading="lazy" />
                    [[/hoverImage]]
                    [[^hoverImage]]
                    <img src="[[ mainImage ]]" class="topproduct-image" loading="lazy" />
                    [[/hoverImage]]
                </div><!-- ending of topproduct-item-image -->
                <div class="topproduct-item-info">
                    <p class="topproduct-title">[[& name ]]</p>
                    [[#hasCategories]]
                    <p class="topproduct-in-category">in [[&category]]</p>
                    [[/hasCategories]]
                    <p class="topproduct-price">
                        [[#price]]
                        [[#discountPercentage]]
                        <span class="topproduct-original-price">
                            [[#priceWithCurrency]][[ price ]][[/priceWithCurrency]]
                        </span>
                         [[/discountPercentage]]
                        [[/price]]
                        [[#priceWithCurrency]][[ sellingPrice ]][[/priceWithCurrency]]
                        <br>
                        <span class="topproduct-item-discount">
                           [[#discountPercentage]]
                          
                               [[discountPercentage]]% off
                           [[/discountPercentage]]
                        </span></p>
                </div><!-- ending of topproduct-item-info -->
            </a><!-- ending of topproduct-item-link -->
            </li><!-- ending of topproduct-item -->
             [[/isBanner]]
               
             [[#isBanner]]
               [[&html]]
             [[/isBanner]]
             
            [[/products]]
        </ul><!-- ending of autocomplete-top-products -->
        [[^isForDefault]]
        <div class="autocomplete-top-products-view-more">
            <button type="button" class="btn btn--small wizzy-autocomplete-top-products-view-more">
                View More
            </button>
        </div>
        [[/isForDefault]]
    </div><!-- ending of top-products -->
</script>
<script type="text/template" id="wizzy-autocomplete-suggestions">
    <div class="wizzy-autocomplete-suggestions">
        [[#displayNoResults]]
        [[#isForEmptyResult]]
          <div class="wizzy-autocomplete-no-results-wrapper">
            [[#query]] 
              <span class="no-results-default-message">Sorry, nothing found for <strong>"[[query]]"</strong>.</span> 
            [[/query]]
            [[#noResultsText]]
              <span class="no-results-custom-message">[[noResultsText]]</span>
            [[/noResultsText]]
          </div>
        [[/isForEmptyResult]]
        [[/displayNoResults]]
        [[#hasSuggestions]]
        <ul class="autocomplete-suggestions-list">
            [[#suggestions]]
            [[#isHead]]
            [[#label]]
            <li class="autocomplete-item-head" data-index="[[index]]">
                [[&label]]
                [[#isRecentSearchHead]]
                [[#isForDefault]]
                    <a class="wizzy-recent-search-clear-all">Clear all</a>
                [[/isForDefault]]
                [[/isRecentSearchHead]]
            </li><!-- ending of autocomplete-item-head -->
            [[/label]]
            [[/isHead]]
            [[^isHead]]
            <li class="autocomplete-item [[#isRecentSearch]][[#mainImage]]wz-recent-image[[/mainImage]][[/isRecentSearch]]">
                <a data-selectable="true" data-searchterm="[[&searchTerm]]" href="#"
                   class="autocomplete-link"
                   data-index="[[index]]">
                    [[#isRecentSearch]]
                        <span class='wizzy-recent-search-icon'> </span>
                        <span class='wizzy-recent-search-clear-icon'> </span>
                        [[#mainImage]]
                            <span class="wizzy-recent-search-image-wrapper">
                                <img src="[[mainImage]]" class="wizzy-recent-search-image" loading="lazy" />
                            </span>
                        [[/mainImage]]
                    [[/isRecentSearch]]

                    [[#isTrendingSearch]]
                        <span class='wizzy-trending-search-icon'> </span>
                    [[/isTrendingSearch]]

                    <span class='wizzy-autocomplete-label'> [[&label]] </span>
                    [[#hasLabelPath]]
                    <ul class="autocomplete-item-path">
                        <li>in</li>
                        [[#labelPath]]
                        <li>[[&label]]</li>
                        [[/labelPath]]
                    </ul>
                    [[/hasLabelPath]]
                    [[^isRecentSearch]]
                        <span class="autocomplete-text-wrapper"></span>
                    [[/isRecentSearch]]
                </a><!-- ending of autocomplete-link -->
            </li><!-- ending of autocomplete-item -->
            [[/isHead]]
            [[/suggestions]]
        </ul>
        [[/hasSuggestions]]
    </div><!-- ending of autocomplete-suggestions -->
</script>
<script type="text/template" id="wizzy-autocomplete-wrapper">
<div class="wizzy-autocomplete-wrapper
onLeft
[[^topProducts]]withoutTopProducts[[/topProducts]] [[^hasSuggestions]]withoutSuggestions[[/hasSuggestions]]  [[#hasToShowBanner]] withPromotionBanners  [[/hasToShowBanner]]"         style="display: [[^isMenuHidden]]flex[[/isMenuHidden]]">
    [[#hasToShowBannerAtTop]] [[&singleBanner]][[/hasToShowBannerAtTop]]
    <div class="wz-autocomplete-sugegstions-products-wrapper">
        [[#topProducts]]
        [[&topProducts]]
        [[/topProducts]]
        [[#suggestions]]
        [[&suggestions]]
        [[/suggestions]]
    </div>
    [[#hasToShowBannerAtBottom]] [[&singleBanner]][[/hasToShowBannerAtBottom]]
    </div>
    <!-- ending of wizzy-autocomplete-wrapper -->
 </script>

<script type="text/template" id="wizzy-progress">
    <div
        class="
          wizzy-skeleton-wrapper wizzy-progress-container [[#isForFilter]][[^isPaginating]]for-filter[[/isPaginating]][[/isForFilter]]
          [[#isPaginating]]for-pagination[[/isPaginating]]
        "
      >
        [[^isForFilter]]
          <div class="wizzy-skeleton-container">
            [[^isPaginating]]
            <div class="wizzy-skeleton-summary-and-sort">
              <span class="wizzy-skeleton-summary wizzy-skeleton-style"> </span>
              <span class="wizzy-skeleton-sort wizzy-skeleton-style"> </span>
            </div>
            [[/isPaginating]]
        
            <div class="wizzy-skeleton-product-filters">
              [[^isPaginating]]
              <div class="wizzy-skeleton-results-filters">
                <span class="wizzy-skeleton-results-filters-header wizzy-skeleton-style"> </span>
                <div class="wizzy-skeleton-results-filters-block">
                  <span class="wizzy-skeleton-results-filters-item-head wizzy-skeleton-style"> </span>
                  <span class="wizzy-skeleton-results-filters-item wizzy-skeleton-results-filters-item-1 wizzy-skeleton-style">
                  </span>
                  <span class="wizzy-skeleton-results-filters-item wizzy-skeleton-results-filters-item-2 wizzy-skeleton-style">
                  </span>
                  <span class="wizzy-skeleton-results-filters-item wizzy-skeleton-results-filters-item-3 wizzy-skeleton-style">
                  </span>
                </div>
                <div class="wizzy-skeleton-results-filters-block">
                  <span class="wizzy-skeleton-results-filters-item-head wizzy-skeleton-style"> </span>
                  <span class="wizzy-skeleton-results-filters-item wizzy-skeleton-results-filters-item-1 wizzy-skeleton-style">
                  </span>
                  <span class="wizzy-skeleton-results-filters-item wizzy-skeleton-results-filters-item-2 wizzy-skeleton-style">
                  </span>
                </div>
              </div>
              [[/isPaginating]]
        
              <div class="wizzy-skeleton-results-list">
                [[#cardsToShow]]
                <div class="wizzy-skeleton-result-product">
                  <div class="wizzy-skeleton-result-product-image wizzy-skeleton-style"></div>
                  <div class="wizzy-skeleton-result-product-info">
                    <span class="wizzy-skeleton-result-product-title wizzy-skeleton-style"> </span>
                    <div class="wizzy-skeleton-result-product-price">
                      <span class="wizzy-skeleton-result-product-discounted-price wizzy-skeleton-style"> </span>
                      <span class="wizzy-skeleton-result-product-regular-price wizzy-skeleton-style"> </span>
                    </div>
                  </div>
                </div>
                [[/cardsToShow]]
              </div>
            </div>
          </div>
        [[/isForFilter]]
      
        [[#isForFilter]] [[^isPaginating]]
          <div
            class="
              wizzy-progress-container [[#isForFilter]][[^isPaginating]]for-filter[[/isPaginating]][[/isForFilter]]
              [[#isPaginating]]for-pagination[[/isPaginating]]
            "
          >
            <div class="wizzy-progress">
              <div class="wizzy-lds-ellipsis">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
              <!-- ending of wizzy-lds-ellipsis -->
            </div>
            <!-- ending of wizzy-progress -->
          </div>
          <!-- ending of wizzy-progress-container -->
          <div class="wizzy-progress-bg for-filter"></div>
          <!-- ending of wizzy-progress-bg -->
        [[/isPaginating]] [[/isForFilter]]
      </div><!-- ending of wizzy-progress-template -->
</script>
<script type="text/template" id="wizzy-common-select">
    <div class="wizzy-common-select-wrapper">
        <div class="wizzy-common-select-container">
            <div class="wizzy-common-select-overlay"></div>
            <div class="wizzy-common-select-selector">
            <span class="wizzy-common-select-label">
                [[#label]]
                [[&label]]
                [[/label]]
            </span>
                <span class="wizzy-common-select-selectedItem">
                [[&selectedItem]]
            </span>
            </div>


            <div class="wizzy-common-select-options">
                [[#items]]
                <div class="wizzy-common-select-option [[#isSelected]]selected[[/isSelected]]" title="[[&label]]">
                    [[&label]]
                </div>
                [[/items]]
            </div>
        </div>
    </div>
</script>
<script type="text/template" id="wizzy-facet-category-item">
    <li class="wizzy-facet-list-item facet-category-hierarchy-item [[#isSelected]]active[[/isSelected]] [[#hasAnyChildSelected]]active[[/hasAnyChildSelected]]"
        data-key="[[ key ]]" data-term="[[& label ]]" title="[[& label ]]">
        <span class="wizzy-facet-list-item-label">
            <span class="wizzy-facet-list-item-checkbox">
                <input type="checkbox" class="wizzy-facet-list-item-checkbox-input" [[#isSelected]]checked[[/isSelected]] />
                <div class="checkbox-indicator"></div>
            </span>
            [[& label ]]
        </span>
        <span class="wizzy-facet-list-item-count">
            ([[ count ]])
        </span>

        [[#childrenHTML]]
        <ul class="wizzy-facet-list facet-child-list">
            [[&childrenHTML]]
        </ul>
        [[/childrenHTML]]
    </li>
</script>
<script type="text/template" id="wizzy-facet-block">
    <div class="wizzy-filters-facet-block
facet-block-[[ divKey ]]
facet-block-[[#isLeft]]left [[#leftFacetCollapsible]]collapsible[[/leftFacetCollapsible]]
[[#leftDefaultCollapsed]][[^isSelected]]collapsed[[/isSelected]][[/leftDefaultCollapsed]]
[[#firstLeftDefaultOpened]]first-opened[[/firstLeftDefaultOpened]][[/isLeft]][[^isLeft]]top[[/isLeft]]"
         data-key="[[ key ]]" [[#parentKey]]data-parentKey="[[parentKey]]" [[/parentKey]]>
    <div class="wizzy-facet-head facet-head-[[divKey]]" title="[[& title ]]">
        <span class="facet-head-title">
            [[& title ]]
        </span>
        <span class="wz-active-facets"></span>
        <span class="facet-head-right">

        </span>
    </div>
    <div class="wizzy-facet-body facet-body-[[divKey]]">
        <div class="facet-search-wrapper">
            <input type="text" class="facet-head-search-input" placeholder="Search [[ title ]]" />
            [[#withSearch]]
            <div class="facet-head-search">
                <a href="#" class="facet-head-search-icon" title="Search [[ title ]]"></a>
            </div>
            [[/withSearch]]
        </div>

        <ul class="wizzy-facet-list">
            [[#items]]
            [[&html]]
            [[/items]]
        </ul>
    </div>
    </div>
</script>
<script type="text/template" id="wizzy-facet-item-common">
    <li class="wizzy-facet-list-item [[#isSwatch]]facet-has-swatch[[/isSwatch]] [[#isSelected]]active[[/isSelected]]"
        data-key="[[ key ]]" data-term="[[& label ]]" title="[[& label ]]">
    <span class="wizzy-facet-list-item-label">
    <span class="wizzy-facet-list-item-checkbox">
        <input type="checkbox" class="wizzy-facet-list-item-checkbox-input" [[#isSelected]]checked[[/isSelected]] />
        <div class="checkbox-indicator"></div>
    </span>

[[#isSwatch]]
<span class="wizzy-facet-item-swatch-wrapper [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
    [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]">
    <span class="wizzy-facet-item-swatch [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
        [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]"
          style="[[#isVisualSwatch]][[#isURLSwatch]]background-image:url([[swatchValue]]);[[/isURLSwatch]]
            [[^isURLSwatch]]background-color:[[swatchValue]];[[/isURLSwatch]][[/isVisualSwatch]]">
        [[#value]]
            <span class="wizzy-facet-swatch-individual-value">[[value]]</span>
        [[/value]]
        [[^isVisualSwatch]]
            <span class="wizzy-facet-swatch-value">[[swatchValue]]</span>
        [[/isVisualSwatch]]
    </span>
</span>
[[/isSwatch]]


    <span class="facet-item-label-value">[[& label ]]</span>
    </span>
        <span class="wizzy-facet-list-item-count">
    ([[ count ]])
    </span>
    </li>
</script>
<script type="text/template" id="wizzy-selected-facet-item-common">
    <li class="wizzy-selected-facet-list-item [[#isSwatch]]facet-has-swatch[[/isSwatch]]" data-facetKey="[[facetKey]]"
        data-key="[[ key ]]" data-term="[[& label ]]" title="[[& label ]]">
    <span class="wizzy-selected-facet-list-item-label">


        [[#isSwatch]]
<span class="wizzy-facet-item-swatch-wrapper [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
    [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]">
    <span class="wizzy-facet-item-swatch [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
        [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]"
          style="[[#isVisualSwatch]][[#isURLSwatch]]background-image:url([[swatchValue]]);[[/isURLSwatch]]
            [[^isURLSwatch]]background-color:[[swatchValue]];[[/isURLSwatch]][[/isVisualSwatch]]">
        [[#value]]
            <span class="wizzy-facet-swatch-individual-value">[[value]]</span>
        [[/value]]
        [[^isVisualSwatch]]
            <span class="wizzy-facet-swatch-value">[[swatchValue]]</span>
        [[/isVisualSwatch]]
    </span>
</span>
[[/isSwatch]]




        <span class="facet-item-label-value"> 
            [[# labelKey ]] 
                <span class="facet-item-label-value-id"> [[& labelKey ]] :</span> 
            [[/ labelKey ]] [[& label ]] 
        </span>
    </span>
        <span class="wizzy-selected-facet-delete"></span>
    </li>
</script>
<script type="text/template" id="wizzy-facet-range-above-item">
    <li class="wizzy-facet-list-item facet-aboveRange-item [[#isSelected]]active[[/isSelected]]" data-key="[[ key ]]"
        data-term="[[ value ]][[&symbol]] &amp; above">
    <span class="wizzy-facet-list-item-label">
    <span class="wizzy-facet-list-item-checkbox">
        <input type="checkbox" class="wizzy-facet-list-item-checkbox-input" [[#isSelected]]checked[[/isSelected]] />
        <div class="checkbox-indicator"></div>
    </span>
    [[ value ]][[&symbol]] [[&sText]]
    </span>
        <span class="wizzy-facet-list-item-count">
    ([[ count ]])
    </span>
    </li>
</script>
<script type="text/template" id="wizzy-facet-range-item">
    <li class="wizzy-facet-list-item facet-range-item" data-key="[[ key ]]" data-term="[[ label ]]">
        [[#withInputFields]]
        <div class="wizzy-facet-range-inputs">
            <div class="wizzy-range-input-wrapper">
                <input type="text" class="wizzy-range-input wizzy-range-min" value="[[ min ]]" min="[[ min ]]" max="[[ max ]]" placeholder="Min">
            </div>
            <span class="wizzy-range-separator"> - </span>
            <div class="wizzy-range-input-wrapper">
                <input type="text" class="wizzy-range-input wizzy-range-max" value="[[ max ]]" min="[[ min ]]" max="[[ max ]]" placeholder="Max">
            </div>
        </div>
        [[/withInputFields]]
        <div class="wizzy-facet-range-slider" data-min="[[ min ]]" data-max="[[ max ]]" data-avg="[[ avg ]]">

        </div>
    </li>
</script>
<script type="text/template" id="wizzy-selected-facets-block">
    <div class="wizzy-filters-selected-facets-block">
        <ul class="wizzy-selected-facet-list">
            [[#items]]
            [[&html]]
            [[/items]]
        </ul>
    </div>
</script>
<script type="text/template" id="wizzy-search-empty-results">
    <div class="wizzy-search-empty-results-wrapper wizzy-suggestions">
        [[#query]]
            <div class="wizzy-empty-results-summary">
                <p>You searched for <span class="wizzy-empty-searched-query">[[ query ]]</span></p>
            </div>
        [[/query]]
        <div class="wizzy-empty-results-icon"></div>
        <div class="wizzy-empty-results-content">
            <h2>[[ title ]]</h2>

            [[#query]]
            <p>Please check the spelling or try searching for something else.</p>
            [[/query]]
    
            [[#lastRequestId]]
            <p class="wizzy-req-ref-id">Ref ID: [[ lastRequestId ]]</p>
            [[/lastRequestId]]
        </div>
        <div class="wizzy-search-wrapper">
            <div class="wizzy-search-results-wrapper">
                <div class="wizzy-search-results-container">    
                    <div class="wizzy-search-results">
                        [[#subTitle]]
                        <div class="wizzy-empty-results-title">[[subTitle]]</div>
                        [[/subTitle]]
                        <ul class="wizzy-search-results-list">
                            [[#suggestions]]
                            [[& html]]
                            [[/suggestions]]
                        </ul><!-- ending of wizzy-search-results-list -->
                    </div>
                </div>
            </div>
        </div>
    </div>

</script>
<script type="text/template" id="wizzy-search-pagination">
    <div class="wizzy-pagination-container">
        <ul class="wizzy-pagination-list">
            <li class="[[^isPrevActive]]inactive[[/isPrevActive]] pagination-arrow previous-arrow"><a href="#"><span
                            class="text">&laquo;</span></a></li>
            [[#items]]
            <li class="[[#isSelected]]active[[/isSelected]] [[customClass]]" title="[[ value ]]" data-page="[[value]]"><a href="#"><span
                            class="text">[[ value ]]</span></a></li>
            [[/items]]
            <li class="[[^isNextActive]]inactive[[/isNextActive]] pagination-arrow next-arrow"><a href="#"><span
                            class="text">&raquo;</span><span class="text-mobile">Show More</span></a></li>
        </ul>
    </div>
</script>
<script type="text/template" id="wizzy-search-results-product">
    <li class="wizzy-result-product wizzy-product-[[id]]
    [[#groupId]]has-variations wizzy-group-product-[[groupId]][[/groupId]]"
        title="[[& name ]]" data-id="[[id]]" data-groupId="[[#groupId]][[groupId]][[/groupId]][[#singleVarientGroupId]][[singleVarientGroupId]][[/singleVarientGroupId]]">

    <span class="wizzy-product-variation-loader-bg"></span>
    <span class="wizzy-product-variation-loader"></span>

    <a href="[[&url]]" class="wizzy-result-product-item">
        <div class="result-product-item-image">
            <img src="[[ mainImage ]]" class="product-item-image" loading="lazy" />
        </div><!-- ending of result-product-item-image -->
        <div class="result-product-item-image hover-image">
            [[#hoverImage]]
            <img src="[[ hoverImage ]]" class="product-item-image" loading="lazy"/>
            [[/hoverImage]]
            [[^hoverImage]]
            <img src="[[ mainImage ]]" class="product-item-image" loading="lazy"/>
            [[/hoverImage]]
        </div><!-- ending of result-product-item-image -->
        <div class="result-product-item-info">
            <p class="product-item-title">[[& name ]]</p>
            [[#subTitle]]
            <p class="product-item-sub-title">[[&subTitle]]</p>
            [[/subTitle]]
            [[#swatches]]
            <div class="product-item-swatch-group
            [[#isPrimary]]swatch-group-primary[[/isPrimary]] swatch-group-[[key]]"
                 data-swatchKey="[[key]]">
                [[#values]]
                <div data-variationId="[[variationId]]" title="[[#value]][[value]][[/value]]"
                     class="product-item-swatch-item
                    [[#isSelected]]swatch-selected[[/isSelected]]
                    [[#inStock]]swatch-in-stock[[/inStock]]">

                    [[#isSwatch]]
                    <span class="wizzy-facet-item-swatch-wrapper [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
    [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]">
    <span class="wizzy-facet-item-swatch [[#isVisualSwatch]]facet-visual-swatch[[/isVisualSwatch]]
        [[^isVisualSwatch]]facet-text-swatch[[/isVisualSwatch]]"
          style="[[#isVisualSwatch]][[#isURLSwatch]]background-image:url([[swatchValue]]);[[/isURLSwatch]]
            [[^isURLSwatch]]background-color:[[swatchValue]];[[/isURLSwatch]][[/isVisualSwatch]]">
         [[^swatchValue]]
                [[#value]]
                    <span class="wizzy-facet-swatch-individual-value">[[value]]</span>
                [[/value]]
        [[/swatchValue]]
        [[^isVisualSwatch]]
            <span class="wizzy-facet-swatch-value">[[swatchValue]]</span>
        [[/isVisualSwatch]]
    </span>
</span>
                    [[/isSwatch]]

                </div>
                [[/values]]
            </div><!-- ending of product-item-swatch-group -->
            [[/swatches]]
            <div class="wizzy-product-item-price-reviews-wrapper">

                <div class="wizzy-product-item-reviews">
                    [[#avgRatings]]
                    <span class="product-item-reviews-avgRatings">[[avgRatings]]</span><span
                            class="product-item-review-wrapper">&#x2605;</span>[[#totalReviews]]<span
                            class="product-item-reviews-totalReviews">([[totalReviews]])</span>[[/
                    totalReviews]]
                    [[/avgRatings]]
                </div>

                <div class="wizzy-product-item-price [[#hasSwatches]]with-swatches[[/hasSwatches]]">
                    [[#price]]
                    [[#discountPercentage]]
                    <span class="product-item-original-price">
                                      [[#priceWithCurrency]][[ price ]][[/priceWithCurrency]]
                                 </span>
   [[/discountPercentage]]
   [[/price]]
                    [[#priceWithCurrency]][[ sellingPrice ]][[/priceWithCurrency]]
  
                    [[#discountPercentage]]
                    <br>
                    <div class="product-item-discount">                              
                                         [[discountPercentage]]% off                                
                    </div>
                                 [[/discountPercentage]]
                </div>

                <div class="wizzy-product-actions">
                    <div class="product_item-actions actions">

                        <div class="actions-primary">
                            [[#displayAddToCart]]
                                <div class="wizzy-product-add-to-cart">                
                                    <form method="post" action="/cart/add">
                                    <input type="hidden" name="id" value="[[id]]" />
                                    <input min="1" type="hidden" id="quantity" name="quantity" value="1"/>
                                    <input type="submit" value="Add to Cart" class="wizzy-tocart-button btn button" />
                                    </form>   
                                </div>
                                [[/displayAddToCart]]
                            </div>

                        <div class="actions-secondary">
                            [[#displayQuickView]]
                                <div class="wizzy-product-quick-view">
                                    <button class="wizzy-quick-view-button" data-resource=[[quickViewResource]]> <span class="wizzy-quick-view-icon"> </span> <span class="wizzy-quick-view-label">Quick view</span> </button> 
                                </div>                               
                            [[/displayQuickView]]
                        </div>


                    </div>
                </div><!-- ending of wizzy-product-actions -->

            </div><!-- ending of wizzy-product-item-price-reviews-wrapper -->
        </div><!-- ending of result-product-item-info -->
    </a><!-- ending of wizzy-result-product-item -->
    </li><!-- ending of wizzy-result-product -->
</script>
<script type="text/template" id="wizzy-search-results">
    <ul class="wizzy-search-results-list">
        [[#products]]
        [[& html ]]
        [[/products]]
    </ul><!-- ending of wizzy-search-results-list -->
</script>
<script type="text/template" id="wizzy-search-sort">
    <div class="wizzy-sort-container" [[#hasToDisplayFiltersAtTop]] style="top:[[filtersButtonOffset]]px"[[/hasToDisplayFiltersAtTop]]>
        <select class="wizzy-sort-select" id="wizzy-sort-select">
            [[#options]]
            <option value="[[ field ]]"
                    data-order="[[order]]"
                    [[#isSelected]]selected[[/isSelected]]>
            [[ label ]]
            </option>
            [[/options]]
        </select>
        [[#displayTileView]]
            <div class="wizzy-tile-view-icon">
                <button class="wizzy-tile-view-button" aria-label="Zoom in and out" data-value="4">
                [[#tileViewConfig]]
                <div class="wizzy-tile-view-icon-grid [[#isActive]] wizzy-filled-grid [[/isActive]]"></div>
                [[/tileViewConfig]] 
                </button>
            </div>
     [[/displayTileView]]
    </div>
</script>
<script type="text/template" id="wizzy-search-summary">
    <div class="wizzy-search-summary-container">
        [[#query]]
        [[#total]]
        <p class="wizzy-summary-head">[[ total ]] Results found for <strong>"[[query]]"</strong>:</p>
        [[/total]]
        [[/query]]
    </div>
</script>
<script type="text/template" id="wizzy-search-wrapper">
    <div class="wizzy-search-wrapper [[#inOnCategoryPage]]wizzy-category-page[[/inOnCategoryPage]] [[#displayTileView]]display-tile-view[[/displayTileView]]
    [[#hasFacets]]has-facets[[/hasFacets]]
    [[#hasToDisplayFiltersAtTop]]has-filters-button-at-top[[/hasToDisplayFiltersAtTop]]
    [[#hasLeftFacets]]has-left-facets[[/hasLeftFacets]]
    [[#hasTopFacets]]has-top-facets[[/hasTopFacets]]
    [[#displayFacetsInDrawer]]has-facets-in-drawer facets-drawer-on-[[facetDrawerPosition]][[/displayFacetsInDrawer]]" [[#displayTileView]]wizzy-tile-view-level="[[tileViewLevel]]"[[/displayTileView]]>

        <div class="wizzy-search-summary-wrapper">
            [[#summary]]
            [[&summary]]
            [[/summary]]
        </div>

        <div class="wizzy-search-results-wrapper">
            [[#hasFacets]]
            [[#hasToDisplayFiltersAtTop]]
            <div class="wizzy-mobile-filter-button" >
            [[/hasToDisplayFiltersAtTop]]
                <a href="#" class="wizzy-filters-mobile-entry [[^sort]]only-filters[[/sort]]" [[#hasToDisplayFiltersAtTop]] style="top:[[filtersButtonOffset]]px"[[/hasToDisplayFiltersAtTop]]>Filters <span class="wz-active-filters-mobile-count"></span> </a>
            [[#hasToDisplayFiltersAtTop]]
            </div> 
            [[/hasToDisplayFiltersAtTop]]
            [[/hasFacets]]

            [[#hasLeftFacets]]
            <div class="wizzy-search-filters-left [[#layout]]wizzy-[[layout]][[/layout]]">

                <div class="wizzy-filters-bg"></div>
                <div class="wizzy-filters-close-btn"></div>
                <div class="wizzy-filters-header">
                    <p class="header-title">Filters</p>
                    [[#hasFilters]]
                    <a href="#" class="wizzy-filters-clear-all">Clear All</a>
                    [[/hasFilters]]
                </div>

                <div class="wizzy-search-filters-left-wrapper">
                    [[#layout]]
                        <div class="wizzy-facet-list-block">
                    [[/layout]]

                    [[#leftFacets]]
                    [[&html]]
                    [[/leftFacets]]

                    [[#layout]]
                        </div>
                    [[/layout]]

                    <div class="wizzy-search-filters-left-mobile-extra">
                    </div><!-- ending of wizzy-search-filters-left-mobile-extra -->

                    [[#layout]]
                        <div class="wizzy-mobile-filter-buttons">
                            <div class="wizzy-filters-close-button-block">
                                <div class="wizzy-filters-close-button">CLOSE</div>
                            </div>
                            <div class="wizzy-mobile-filter-buttons-divider"></div>
                            <div class="wizzy-apply-all-button-block">
                                <div class="wizzy-apply-all-button">APPLY</div>
                            </div>
                        </div>
                    [[/layout]]

                </div>

            </div><!-- ending of wizzy-search-filters-->
            [[/hasLeftFacets]]

            <div class="wizzy-search-results-container">

                <div class="wizzy-search-filters-top">
                [[#displayFacetsInDrawer]]
                    <div class="wizzy-search-filters-drawer">
                        <div class="wizzy-search-filters-drawer-button">
                            <a href="#" class="wizzy-filters-desktop-entry">
                                <span class="wizzy-filters-button"></span>
                                <span>Filters</span>
                            </a>
                        </div>
                    </div>
                [[/displayFacetsInDrawer]]   
                    <div class="search-filters-top-wrapper">
                        <div class="wizzy-search-filters-list-top">
                            [[#topFacets]]
                            [[&html]]
                            [[/topFacets]]

                        </div><!-- ending of wizzy-search-filters-list-top -->

                        <div class="wizzy-search-sort-wrapper">
                            [[#sort]]
                            [[&sort]]
                            [[/sort]]
                        </div><!-- ending of wizzy-search-sort-wrapper -->
                    </div><!-- ending of search-filters-top-wrapper-->

                    <div class="filters-list-top-values-wrapper">

                    </div><!-- ending of filters-list-top-values-wrapper -->

                    <div class="wizzy-selected-filters">
                        [[&selectedFacets]]
                    </div><!-- ending of wizzy-selected-filters -->

                </div><!-- ending of wizzy-search-filters-->

                [[#hasToDisplayConversationalFilters]]
                <div class="wz-conversational-filters-wrapper">
                    <div class=wz-conversational-filters-error-message></div>
                    <div class="wz-conversational-filters-input-box">
                        <span class="wz-conversational-filters-ai-icon"></span>
                        <input type="text" class="wz-conversational-filters-input" placeholder="Type anything to narrow down results..."/>
                        <button class="wz-conversational-filters-send-button">
                            <span class="wz-conversational-filters-send-button-icon"></span>
                        </button>
                    </div>
                </div>
                [[/hasToDisplayConversationalFilters]]

                <div class="wizzy-search-results">
                    [[& products ]]
                </div><!-- ending of wizzy-search-filters-->

                <div class="wizzy-search-pagination">
                    [[& pagination ]]
                </div>

            </div><!-- ending of wizzy-search-results-->

        </div><!-- ending of wizzy-search-results-container -->
    </div><!-- ending of wizzy-search-wrapper-->

    [[#addMoveToTopWidget]]
    <div class="wizzy-scroll-to-top-wrapper">
        <div class="wizzy-scroll-to-top-button">

        </div><!-- ending of wizzy-scroll-to-top-button -->
    </div><!-- ending of wizzy-scroll-to-top-wrapper -->
    [[/addMoveToTopWidget]]
</script>

<script type="text/template" id="wizzy-facet-range-list-item">
    <li class="wizzy-facet-list-item facet-rangeList-item [[#isSelected]]active[[/isSelected]]" data-key="[[ key ]]"
        data-term="[[ value ]]">
       <span class="wizzy-facet-list-item-label [[#hasOnlyFrom]] wizzy-range-has-only-from[[/hasOnlyFrom]] [[#hasOnlyTo]] wizzy-range-has-only-to[[/hasOnlyTo]] [[#hasToAndFrom]] wizzy-range-has-to-and-from[[/hasToAndFrom]]">
        <span class="wizzy-facet-list-item-checkbox">
            <input type="checkbox" class="wizzy-facet-list-item-checkbox-input" [[#isSelected]]checked[[/isSelected]] />
            <div class="checkbox-indicator"></div>
        </span>
        <span class="wizzy-facet-range-list-label">
            [[#fromValue]]
                [[fromValue]]
            [[/fromValue]]
            [[#hasToAndFrom]]<span class="wizzy-facet-range-list-sep"></span>[[/hasToAndFrom]]
            [[#toValue]]
                [[toValue]]
            [[/toValue]]                                                
        </span>
      </span>
        <span class="wizzy-facet-list-item-count">
       ([[ count ]])
      </span>
    </li>
</script>

<script type="text/template" id="wizzy-collection-empty-results">

    <div class="wizzy-search-empty-results-wrapper wizzy-suggestions">
        <div class="wizzy-empty-results-icon"></div>
        <div class="wizzy-empty-results-content">
            <h2>[[ title ]]</h2>
           
            [[#lastRequestId]]
            <p class="wizzy-req-ref-id">Ref ID: [[ lastRequestId ]]</p>
            [[/lastRequestId]]
        </div>
        <div class="wizzy-search-wrapper">
            <div class="wizzy-search-results-wrapper">
                <div class="wizzy-search-results-container">
                    <div class="wizzy-search-results">
                        <ul class="wizzy-search-results-list">
                            [[#suggestions]]
                              [[& html]]
                            [[/suggestions]]
                        </ul><!-- ending of wizzy-search-results-list -->
                    </div>
                </div>
            </div>
        </div>
    </div>

</script>

<script type="text/template" id="wizzy-popup-modal">

    <div class="wizzy-popup-modal-wrapper">
      <div class="wizzy-popup-modal-overlay"></div>
      
      <div class="wizzy-popup-modal-box-wrapper">
      
        <div class="wizzy-popup-modal-box">
            <div class="wizzy-popup-modal-box-head">
              
              <div class="wizzy-popup-modal-close">
                <span class="wizzy-popup-modal-icon"></span>
              </div>
              
            </div><!-- ending of wizzy-popup-modal-box-head -->
            
            <div class="wizzy-popup-modal-box-content">
            
                <div class="wizzy-progress-container">
                    <div class="wizzy-progress">
                    <div class="wizzy-lds-ellipsis">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>
                    </div><!-- ending of wizzy-lds-ellipsis -->
                    </div><!-- ending of wizzy-progress -->
	            </div><!--ending of wizzy-progress-container -->
	            <div class="wizzy-progress-bg"></div><!-- ending of wizzy-progress-bg -->
            
            </div> <!-- ending of wizzy-popup-modal-box-content -->
            
          </div> <!-- ending of wizzy-popup-modal-box -->
      
      </div><!--ending of wizzy-popup-modal-box-wrapper-->
    </div><!-- ending of wizzy-popup-modal-wrapper -->
    
  </script>

    <script type="text/template" id="wizzy-grid-facet-block">

        <div class="wizzy-grid-filters-box wizzy-filters-facet-block facet-block-[[ divKey ]] facet-block-[[#isLeft]]left [[#leftFacetCollapsible]]collapsible[[/leftFacetCollapsible]] [[#leftDefaultCollapsed]][[^isSelected]]collapsed[[/isSelected]][[/leftDefaultCollapsed]] [[#firstLeftDefaultOpened]]first-opened[[/firstLeftDefaultOpened]][[/isLeft]][[^isLeft]]top[[/isLeft]]"          data-key="[[ key ]]" [[#parentKey]]data-parentKey="[[parentKey]]" [[/parentKey]]>     
        <div class="wizzy-facet-head facet-head-[[divKey]]" title="[[& title ]]">         
                <span class="facet-head-title">[[& title ]]</span>         
                <span class="facet-head-right">          </span>     
        </div>
        <div class="wizzy-facet-body facet-body-[[divKey]]">
            <ul class="wizzy-facet-list">
                [[#items]]             
                    [[&html]]             
                [[/items]] 
            <button class="wzGridFilters-more-less-btn" style="display: none;">[[#moreBtnText]][[moreBtnText]][[/moreBtnText]]</button>
            </ul>
        </div>
        </div>
        
    </script>

    <script type="text/template" id="wizzy-promotion-banner">
      <div class="wz-promotion-banner [[#gridWidth]]wz-grid-type wz-grid-[[gridWidth]][[/gridWidth]] [[^gridWidth]] wz-banner-type [[/gridWidth]] "   [[#gridWidth]]data-grid-width="[[gridWidth]]"[[/gridWidth]]>
        [[#targetUrl]]<a class="wz-banner-target-link" href="[[targetUrl]]">[[/targetUrl]]
          <div class="wz-promotion-banner-image">
            <div class="wz-banner-image" style="background-image: url('[[imageUrl]]');"></div>
          </div>
          
          <div class="wz-promotion-banner-image wz-hover-image">
            [[#imageHoverUrl]]
              <div class="wz-banner-image" style="background-image: url('[[imageHoverUrl]]');" loading="lazy"></div>
            [[/imageHoverUrl]]
            [[^imageHoverUrl]]
              <div class="wz-banner-image" style="background-image: url('[[imageUrl]]');"></div>
            [[/imageHoverUrl]]
          </div>    
        [[#targetUrl]]</a>[[/targetUrl]]
      </div>
    </script><!-- END app snippet --><!-- BEGIN app snippet: wizzy_mustache_templates_settings_default --><script type="text/javascript">

 function setWizzyThemeSettings()
 {

 }

</script><!-- END app snippet -->

<script type="text/javascript">
    window.onWizzyConfigUpdatedCalled = false;
    window.foundWizzyConfig = false;
    window.wizzyConfigUpdated = false;
    window.wizzyUserConfig = JSON.parse('{"loggedInUser":{"id":""}}');
    window.wizzyConfig = JSON.parse('{"filters":{"configs":{"keepOpenedInMobileAfterApply":false}},"credentials":{"apiKey":"","storeId":""},"search":{"addToCart":{"data":[],"display":true},"addToWishlist":{"data":[],"display":true},"enabled":true,"input":{"dom":".wizzy-search-input","placeholder":"Search entire store here..."},"configs":{"general":{"dom":".wizzy-main-content","searchEndpoint":"\\/pages\\/search","noOfProducts":30,"includeOutOfStock":false,"behaviour":"on_form_submmission","formSubmissionBehaviour":"replace_columns_on_same_page"},"facets":{"configs":[],"categoryDisplay":"list","leftFacets":{"collapsible":true,"defaultCollapsed":false,"firstLeftDefaultOpened":true}},"sorts":{"configs":[]},"swatches":{"configs":[]},"pagination":{"type":"infinite_scroll","moveToTopWidget":{"add":false}}},"view":{"domSelector":".wizzy-main-content","templates":{"literals":{"emptyCategoryPageTitle":"We couldn\`t find any Products for this Collection!","emptySearchResultPageTitle":"We couldn\`t find any matches!"},"summary":"#wizzy-search-summary","wrapper":"#wizzy-search-wrapper","results":"#wizzy-search-results","product":"#wizzy-search-results-product","emptyResults":"#wizzy-search-empty-results","emptyCollectionResults":"#wizzy-collection-empty-results","facets":{"common":"#wizzy-facet-block","item":"#wizzy-facet-item-common","rangeItem":"#wizzy-facet-range-item","commonRangeAboveItem":"#wizzy-facet-range-above-item","categoryItem":"#wizzy-facet-category-item","selectedItem":"#wizzy-selected-facet-item-common","selectedCommon":"#wizzy-selected-facets-block"},"pagination":"#wizzy-search-pagination","sort":"#wizzy-search-sort"}}},"common":{"isLazyInit":false,"isOnLoadDOMInit":true,"lazyDOMConfig":{"searchInputIdentifiers":[{"dom":"header input","type":"search"}],"contentDOMIdentifiers":["#MainContent",".main-content"],"identifiersToClickOnSearch":[".search-modal__content .modal__close-button"],"identifiersToHideOnSearch":[]},"isOnCategoryPage":false,"isOnCategoryListing":false,"isOnProductViewPage":false,"hasToReplaceCollectionPages":false,"useCollectionHandleAsId":true,"categoryUrlKey":"","currentProductId":"","view":{"templating":{"mustache":{"delimiters":["[[","]]"]}},"templates":{"progress":"#wizzy-progress","select":"#wizzy-common-select","literals":{"sortBy":"Sort By"}}},"templateAttributes":[]},"autocomplete":{"enabled":true,"checked":false,"configs":{"general":{"openCategoryPage":false},"defaultBehaviour":{"suggestions":{"enabled":false,"displayRecent":false,"displayTrending":false,"defaultPool":[]},"topProducts":{"enabled":false,"displayRecent":"false","displayTrending":"false","defaultPool":{"method":"filters","expiry":"session","data":{"categories":[null],"productsCount":6}}}}},"menu":{"suggestionsCount":10,"alignment":"left","noResultsBehaviour":"hide_menu","noResultsText":"No results found.","sections":[],"firstSection":"categories","categories":{"title":"Categories"},"others":{"title":"Others"},"brands":{"title":"Brands"},"view":{"menu":".wizzy-autocomplete-wrapper","selectable":"selectable","searchterm":"searchterm","position":"left","text-wrapper":".autocomplete-text-wrapper","wrapper":".wizzy-body-end-wrapper","topProductsBlock":".wizzy-autocomplete-top-products","suggestionLink":".autocomplete-link","templates":{"wrapper":"#wizzy-autocomplete-wrapper","suggestions":"#wizzy-autocomplete-suggestions","products":"#wizzy-autocomplete-topproducts"}}},"topProducts":{"suggestTopProduts":true,"count":6,"title":"Top Products"},"pages":{"title":"Pages"},"recentSearches":{"title":"Recent Searches"}},"pageStore":[],"store":{"currency":{"code":"USD","symbol":"\$"}},"analytics":{"enabled":true,"configs":{"general":[]},"endpoints":{"clicks":"http:\\/\\/shopify.1.in.ngrok.io\\/api\\/events\\/track","sessions":"","views":"","conversions":"http:\\/\\/shopify.1.in.ngrok.io\\/api\\/events\\/track"}}}');
</script>
<script type="text/javascript" defer="">

    window.isOnCollectionTemplate = false;
    window.onWizzyLoaded = [];


    

    

    

    

    

        
        var wConfig = '{\\"credentials\\":{\\"apiKey\\":\\"c1FNWE5HN2lTKzQ5enlUanVTZzVSOG14aGExeDFLbzNGZHR0UGRPT3Jxb0t0NDJDWFdVa2JVN251QklyamlUUDlKT3Zpd1Q3WlFQOW1CQ0Q5ajMxUHB6bWp6ZVRGcGxSNGhZNHI5WXI1cVk9\\",\\"storeId\\":\\"33381c500af811f19e330a0c8095feae\\"},\\"search\\":{\\"addToCart\\":{\\"data\\":[],\\"display\\":true,\\"method\\":\\"ajax\\"},\\"quickView\\":{\\"data\\":[],\\"display\\":false},\\"tileView\\":{\\"display\\":false},\\"addToWishlist\\":{\\"data\\":[],\\"display\\":true},\\"enabled\\":true,\\"input\\":{\\"dom\\":\\".wizzy-search-input\\",\\"placeholder\\":\\"Search entire store here...\\"},\\"configs\\":{\\"general\\":{\\"dom\\":\\".wizzy-main-content\\",\\"searchEndpoint\\":\\"/pages/search\\",\\"noOfProducts\\":24,\\"includeOutOfStock\\":true,\\"displayAllVariants\\":false,\\"behaviour\\":\\"on_form_submmission\\",\\"formSubmissionBehaviour\\":\\"redirect_page\\",\\"variantsGroupBy\\":\\"\\"},\\"facets\\":{\\"configs\\":[{\\"label\\":\\"Veg/Non-Veg\\",\\"key\\":\\"product_veg_non_veg_custom\\",\\"position\\":\\"left\\",\\"order\\":1},{\\"label\\":\\"Brand\\",\\"key\\":\\"brands\\",\\"position\\":\\"left\\",\\"order\\":2},{\\"label\\":\\"Dog/Cat\\",\\"key\\":\\"product_shop_by_custom\\",\\"position\\":\\"left\\",\\"order\\":3},{\\"label\\":\\"Life Stage\\",\\"key\\":\\"product_life_stage_custom\\",\\"position\\":\\"left\\",\\"order\\":4},{\\"label\\":\\"Breed Size\\",\\"key\\":\\"product_breed_size_custom\\",\\"position\\":\\"left\\",\\"order\\":5},{\\"label\\":\\"Product Type\\",\\"key\\":\\"product_product_type\\",\\"position\\":\\"left\\",\\"order\\":6},{\\"label\\":\\"Special Diet\\",\\"key\\":\\"product_special_diet_custom\\",\\"position\\":\\"left\\",\\"order\\":7},{\\"label\\":\\"Protein Source\\",\\"key\\":\\"product_protein_type_custom\\",\\"position\\":\\"left\\",\\"order\\":8},{\\"label\\":\\"Colour\\",\\"key\\":\\"product_colour_custom\\",\\"position\\":\\"left\\",\\"order\\":9},{\\"label\\":\\"Print & Pattern\\",\\"key\\":\\"product_print_pattern_custom\\",\\"position\\":\\"left\\",\\"order\\":10},{\\"label\\":\\"Price\\",\\"key\\":\\"sellingPrice\\",\\"position\\":\\"left\\",\\"order\\":11},{\\"label\\":\\"Weight\\",\\"key\\":\\"product_Weight\\",\\"position\\":\\"left\\",\\"order\\":12},{\\"label\\":\\"Size\\",\\"key\\":\\"product_Size\\",\\"position\\":\\"left\\",\\"order\\":13},{\\"label\\":\\"Sub Category\\",\\"key\\":\\"product_sub_category_custom\\",\\"position\\":\\"left\\",\\"order\\":14},{\\"label\\":\\"Discount\\",\\"key\\":\\"product_discount_range_custom\\",\\"position\\":\\"left\\",\\"order\\":15},{\\"label\\":\\"Featured\\",\\"key\\":\\"product_featured_filters_custom\\",\\"position\\":\\"left\\",\\"order\\":16}],\\"categoryDisplay\\":\\"list\\",\\"leftFacets\\":{\\"collapsible\\":false,\\"defaultCollapsed\\":false,\\"firstLeftDefaultOpened\\":true},\\"filtersButtonMobile\\":{\\"position\\":\\"top\\",\\"offset\\":5}},\\"sorts\\":{\\"configs\\":[{\\"label\\":\\"Featured\\",\\"field\\":\\"relevance\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Best selling\\",\\"field\\":\\"product_wizzy-best-selling_sortOrder:float\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, A-Z\\",\\"field\\":\\"name\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, Z-A\\",\\"field\\":\\"name\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Price, low to high\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Price, high to low\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Newest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Oldest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"asc\\"}],\\"addBestSellingAsSecondSort\\":false,\\"bestSellingCategoryHandle\\":\\"wizzy-best-selling\\"},\\"swatches\\":{\\"configs\\":[{\\"key\\":\\"product_Size\\"},{\\"key\\":\\"product_Pack Size\\"},{\\"key\\":\\"product_Weight\\"},{\\"key\\":\\"product_Capacity\\"}]},\\"pagination\\":{\\"type\\":\\"infinite_scroll\\",\\"moveToTopWidget\\":{\\"add\\":false}},\\"noProductsFound\\":{\\"showProducts\\":true,\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"productsCount\\":24,\\"categories\\":[\\"bestselling-items\\"]}}}},\\"view\\":{\\"domSelector\\":\\".wizzy-main-content\\",\\"noProductsFoundDOM\\":\\".wizzy-main-content\\",\\"templates\\":{\\"literals\\":{\\"emptyCategoryPageTitle\\":\\"We couldn\\'t find any Products for this Collection!\\",\\"emptySearchResultPageTitle\\":\\"Oops! We couldn’t fetch anything for\\",\\"emptySearchResultPageSubTitle\\":\\"Try another search, or explore some of our most-loved picks\\"},\\"summary\\":\\"#wizzy-search-summary\\",\\"wrapper\\":\\"#wizzy-search-wrapper\\",\\"results\\":\\"#wizzy-search-results\\",\\"product\\":\\"#wizzy-search-results-product\\",\\"emptyResults\\":\\"#wizzy-search-empty-results\\",\\"emptyCollectionResults\\":\\"#wizzy-collection-empty-results\\",\\"facets\\":{\\"common\\":\\"#wizzy-facet-block\\",\\"item\\":\\"#wizzy-facet-item-common\\",\\"rangeItem\\":\\"#wizzy-facet-range-item\\",\\"commonRangeAboveItem\\":\\"#wizzy-facet-range-above-item\\",\\"categoryItem\\":\\"#wizzy-facet-category-item\\",\\"selectedItem\\":\\"#wizzy-selected-facet-item-common\\",\\"selectedCommon\\":\\"#wizzy-selected-facets-block\\",\\"gridFilterCommon\\":\\"#wizzy-grid-facet-block\\"},\\"pagination\\":\\"#wizzy-search-pagination\\",\\"sort\\":\\"#wizzy-search-sort\\"}}},\\"common\\":{\\"isLazyInit\\":false,\\"isOnLoadDOMInit\\":true,\\"lazyDOMConfig\\":{\\"searchInputIdentifiers\\":[{\\"dom\\":\\".wz-for-desktop .wz-search-input, #search_mini_form .input-text\\",\\"type\\":\\"text\\"}],\\"contentDOMIdentifiers\\":[\\"#MainContent\\",\\".main-content\\"],\\"identifiersToClickOnSearch\\":[\\".search-modal__content .modal__close-button\\"],\\"identifiersToHideOnSearch\\":[]},\\"isOnCategoryPage\\":false,\\"isOnCategoryListing\\":false,\\"isOnProductViewPage\\":false,\\"hasToReplaceCollectionPages\\":false,\\"useCollectionHandleAsId\\":true,\\"executeSearchOn404\\":false,\\"categoryUrlKey\\":\\"\\",\\"currentProductId\\":\\"\\",\\"view\\":{\\"templating\\":{\\"mustache\\":{\\"delimiters\\":[\\"[[\\",\\"]]\\"]}},\\"templates\\":{\\"progress\\":\\"#wizzy-progress\\",\\"promotionBanner\\":\\"#wizzy-promotion-banner\\",\\"select\\":\\"#wizzy-common-select\\",\\"literals\\":{\\"sortBy\\":\\"Sort By\\"}}},\\"templateAttributes\\":[]},\\"autocomplete\\":{\\"enabled\\":true,\\"searchBar\\":{\\"hasAnimatedPlaceholders\\":true,\\"animatedPlaceholders\\":[\\"Search for Dog Food\\",\\"Search for Cat Food\\",\\"Search for Shampoos\\",\\"Search for Sweaters\\",\\"Search for Dog Treats\\"]},\\"configs\\":{\\"general\\":{\\"openCategoryPage\\":true},\\"defaultBehaviour\\":{\\"suggestions\\":{\\"enabled\\":true,\\"displayRecent\\":true,\\"displayTrending\\":false,\\"defaultPool\\":[{\\"value\\":\\"Ice Cream\\",\\"valueHighlighted\\":\\"Ice Cream\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Wet Food\\",\\"valueHighlighted\\":\\"Dog Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Wet Food\\",\\"valueHighlighted\\":\\"Cat Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Raincoats\\",\\"valueHighlighted\\":\\"Raincoats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Bone Broth\\",\\"valueHighlighted\\":\\"Bone Broth\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Treats\\",\\"valueHighlighted\\":\\"Cat Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Treats\\",\\"valueHighlighted\\":\\"Dog Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Bowls\\",\\"valueHighlighted\\":\\"Dog Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Bowls\\",\\"valueHighlighted\\":\\"Cat Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"}]},\\"topProducts\\":{\\"enabled\\":false,\\"displayRecent\\":\\"false\\",\\"displayTrending\\":\\"false\\",\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"categories\\":[\\"bestselling-items\\"],\\"productsCount\\":6}}}}},\\"menu\\":{\\"suggestionsCount\\":6,\\"alignment\\":\\"left\\",\\"noResultsBehaviour\\":\\"hide_menu\\",\\"noResultsText\\":\\"No results found.\\",\\"sections\\":[\\"categories\\"],\\"firstSection\\":\\"categories\\",\\"categories\\":{\\"title\\":\\"Trending at HPC\\"},\\"others\\":{\\"title\\":\\"Trending Searches\\"},\\"brands\\":{\\"title\\":\\"Brands\\"},\\"view\\":{\\"menu\\":\\".wizzy-autocomplete-wrapper\\",\\"selectable\\":\\"selectable\\",\\"searchterm\\":\\"searchterm\\",\\"position\\":\\"left\\",\\"text-wrapper\\":\\".autocomplete-text-wrapper\\",\\"wrapper\\":\\".wizzy-body-end-wrapper\\",\\"topProductsBlock\\":\\".wizzy-autocomplete-top-products\\",\\"suggestionLink\\":\\".autocomplete-link\\",\\"suggestionLabel\\":\\".wizzy-autocomplete-label\\",\\"templates\\":{\\"wrapper\\":\\"#wizzy-autocomplete-wrapper\\",\\"suggestions\\":\\"#wizzy-autocomplete-suggestions\\",\\"products\\":\\"#wizzy-autocomplete-topproducts\\"}}},\\"topProducts\\":{\\"suggestTopProduts\\":true,\\"count\\":4,\\"title\\":\\"Top Products\\"},\\"pages\\":{\\"title\\":\\"Pages\\"},\\"recentSearches\\":{\\"title\\":\\"Recent Search\\"},\\"trendingSearches\\":{\\"title\\":\\"Trending Searches\\"}},\\"pageStore\\":[],\\"store\\":{\\"currency\\":{\\"code\\":\\"USD\\",\\"symbol\\":\\"\$\\"}},\\"analytics\\":{\\"enabled\\":true,\\"generateEvents\\":true,\\"configs\\":{\\"general\\":[]},\\"endpoints\\":{\\"clicks\\":\\"https://shopify-app.wizzy.ai/api/events/track\\",\\"sessions\\":\\"\\",\\"views\\":\\"\\",\\"conversions\\":\\"https://shopify-app.wizzy.ai/api/events/track\\"}},\\"filters\\":{\\"configs\\":{\\"keepOpenedInMobileAfterApply\\":false,\\"displayAsDrawer\\":true,\\"drawerPosition\\":\\"right\\",\\"layout\\":\\"v2\\",\\"vals\\":{\\"product_Weight\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"60 g\\",\\"70 g\\",\\"100 g\\",\\"105 g\\",\\"150 g\\",\\"200 g\\",\\"250 g\\",\\"270 g\\",\\"300 g\\",\\"320 g\\",\\"340 g\\",\\"370 g\\",\\"400 g\\",\\"420 g\\",\\"450 g\\",\\"480 g\\",\\"500 g\\",\\"525 g\\",\\"800 g\\",\\"850 g\\",\\"1 kg\\",\\"1.1 kg\\",\\"1.2 kg\\",\\"1.5 kg\\",\\"1.8 kg\\",\\"2 kg\\",\\"2.1 kg\\",\\"2.5 kg\\",\\"2.8 kg\\",\\"3 kg\\",\\"3.5 kg\\",\\"4 kg\\",\\"4.3 kg\\",\\"4.5 kg\\",\\"5 kg\\",\\"5.4 kg\\",\\"5.5 kg\\",\\"5.6 kg\\",\\"6 kg\\",\\"6.5 kg\\",\\"6.8 kg\\",\\"7 kg\\",\\"7.5 kg\\",\\"8 kg\\",\\"8.6 kg\\",\\"9.7 kg\\",\\"10 kg\\",\\"11 kg\\",\\"11.4 kg\\",\\"12 kg\\",\\"12.2 kg\\",\\"14 kg\\",\\"14.5 kg\\",\\"15 kg\\",\\"17 kg\\",\\"17.2 kg\\",\\"18 kg\\",\\"20 kg\\",\\"12 + 3 kg\\"]},\\"product_Size\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"XXS\\",\\"XS\\",\\"XS/S\\",\\"S\\",\\"S/M\\",\\"M\\",\\"M/L\\",\\"L\\",\\"L/XL\\",\\"XL\\",\\"XXL\\",\\"3XL\\",\\"4XL\\",\\"5XL\\",\\"6XL\\",\\"3.5 cm\\",\\"4 cm\\",\\"4.0 cm\\",\\"4.5 cm\\",\\"5 cm\\",\\"5.7 cm\\",\\"6 cm\\",\\"6.4 cm\\",\\"7 cm\\",\\"7.5 cm\\",\\"8 cm\\",\\"10 cm\\",\\"12 cm\\",\\"15 cm\\",\\"23 cm\\",\\"24 cm\\",\\"26 cm\\",\\"28 cm\\",\\"30 cm\\",\\"37 cm\\",\\"47 cm\\",\\"120 cm\\",\\"160 cm\\",\\"16x24 cm\\",\\"18x24 cm\\",\\"45x60 cm\\",\\"60x60 cm\\",\\"90x60 cm\\",\\"2.5 Feet\\",\\"3.5 Feet\\",\\"21 Inches\\",\\"28 Inches\\",\\"32 Inches\\",\\"40 Inches\\",\\"48 Inches\\",\\"31 x 24 inches\\",\\"39 x 31 inches\\",\\"1.40m X 1.45m\\",\\"1.45m X 1.60m\\",\\"107 X 72 X 79 cm\\",\\"10L\\",\\"118 X 77 X 84 cm\\",\\"12 X 12 X 21 inches\\",\\"17 x 12 x 5 inches\\",\\"19 X 10 X 11 inches\\",\\"20 x 14 x 5 inches\\",\\"31 x 22 x 24 in\\",\\"37 x 24 x 27 in\\",\\"43 x 28 x 31 in\\",\\"46 x 30 x 34 in\\",\\"5L\\",\\"76 X 48 X 53 cm\\",\\"91 X 57 X 62 cm\\",\\"L-75g\\",\\"L-90g\\",\\"L/XXL\\",\\"M-55g\\",\\"M-60g\\",\\"Pack Of 1\\",\\"Pack Of 2\\",\\"Pack Of 3\\",\\"Pack Of 4\\",\\"Pack Of 5\\",\\"Pack Of 12\\",\\"Pack Of 14\\",\\"Pack Of 24\\",\\"Pack Of 28\\",\\"Pack Of 42\\",\\"Pack Of 48\\",\\"Pack Of 56\\",\\"Pack Of 96\\",\\"Pack Of 98\\",\\"S-25g\\",\\"XL-110g\\",\\"XL/XXL\\"]}}},\\"view\\":{\\"templates\\":{\\"literals\\":{\\"gridMoreButton\\":\\"More +\\",\\"gridLessButton\\":\\"Less -\\"}}}},\\"gridFilters\\":{\\"enabled\\":true,\\"filters\\":[{\\"key\\":\\"product_veg_non_veg_custom\\",\\"question\\":\\"Do you want Veg items or Non-Veg items?\\",\\"after\\":{\\"web\\":8,\\"mobile\\":8}},{\\"key\\":\\"brands\\",\\"question\\":\\"Pick your Favourite Brand:\\",\\"after\\":{\\"web\\":16,\\"mobile\\":16}},{\\"key\\":\\"product_shop_by_custom\\",\\"question\\":\\"You want products for Dog or Cat?\\",\\"after\\":{\\"web\\":24,\\"mobile\\":24}},{\\"key\\":\\"product_life_stage_custom\\",\\"question\\":\\"How old is your pet?\\",\\"after\\":{\\"web\\":32,\\"mobile\\":32}},{\\"key\\":\\"product_product_type\\",\\"question\\":\\"Filter by Product Type:\\",\\"after\\":{\\"web\\":40,\\"mobile\\":40}},{\\"key\\":\\"product_colour_custom\\",\\"question\\":\\"Refine by Color:\\",\\"after\\":{\\"web\\":48,\\"mobile\\":48}},{\\"key\\":\\"product_print_pattern_custom\\",\\"question\\":\\"Filter by: Print & Pattern\\",\\"after\\":{\\"web\\":56,\\"mobile\\":56}},{\\"key\\":\\"product_sub_category_custom\\",\\"question\\":\\"Refine by Sub Category:\\",\\"after\\":{\\"web\\":64,\\"mobile\\":64}}],\\"configs\\":{\\"maxVisibleItems\\":{\\"desktop\\":10,\\"mobile\\":10}}}}';

        var getWizzyConfiguredSortOptions = function() {
            let defaultConfig = JSON.parse('{\\"credentials\\":{\\"apiKey\\":\\"c1FNWE5HN2lTKzQ5enlUanVTZzVSOG14aGExeDFLbzNGZHR0UGRPT3Jxb0t0NDJDWFdVa2JVN251QklyamlUUDlKT3Zpd1Q3WlFQOW1CQ0Q5ajMxUHB6bWp6ZVRGcGxSNGhZNHI5WXI1cVk9\\",\\"storeId\\":\\"33381c500af811f19e330a0c8095feae\\"},\\"search\\":{\\"addToCart\\":{\\"data\\":[],\\"display\\":true,\\"method\\":\\"ajax\\"},\\"quickView\\":{\\"data\\":[],\\"display\\":false},\\"tileView\\":{\\"display\\":false},\\"addToWishlist\\":{\\"data\\":[],\\"display\\":true},\\"enabled\\":true,\\"input\\":{\\"dom\\":\\".wizzy-search-input\\",\\"placeholder\\":\\"Search entire store here...\\"},\\"configs\\":{\\"general\\":{\\"dom\\":\\".wizzy-main-content\\",\\"searchEndpoint\\":\\"/pages/search\\",\\"noOfProducts\\":24,\\"includeOutOfStock\\":true,\\"displayAllVariants\\":false,\\"behaviour\\":\\"on_form_submmission\\",\\"formSubmissionBehaviour\\":\\"redirect_page\\",\\"variantsGroupBy\\":\\"\\"},\\"facets\\":{\\"configs\\":[{\\"label\\":\\"Veg/Non-Veg\\",\\"key\\":\\"product_veg_non_veg_custom\\",\\"position\\":\\"left\\",\\"order\\":1},{\\"label\\":\\"Brand\\",\\"key\\":\\"brands\\",\\"position\\":\\"left\\",\\"order\\":2},{\\"label\\":\\"Dog/Cat\\",\\"key\\":\\"product_shop_by_custom\\",\\"position\\":\\"left\\",\\"order\\":3},{\\"label\\":\\"Life Stage\\",\\"key\\":\\"product_life_stage_custom\\",\\"position\\":\\"left\\",\\"order\\":4},{\\"label\\":\\"Breed Size\\",\\"key\\":\\"product_breed_size_custom\\",\\"position\\":\\"left\\",\\"order\\":5},{\\"label\\":\\"Product Type\\",\\"key\\":\\"product_product_type\\",\\"position\\":\\"left\\",\\"order\\":6},{\\"label\\":\\"Special Diet\\",\\"key\\":\\"product_special_diet_custom\\",\\"position\\":\\"left\\",\\"order\\":7},{\\"label\\":\\"Protein Source\\",\\"key\\":\\"product_protein_type_custom\\",\\"position\\":\\"left\\",\\"order\\":8},{\\"label\\":\\"Colour\\",\\"key\\":\\"product_colour_custom\\",\\"position\\":\\"left\\",\\"order\\":9},{\\"label\\":\\"Print & Pattern\\",\\"key\\":\\"product_print_pattern_custom\\",\\"position\\":\\"left\\",\\"order\\":10},{\\"label\\":\\"Price\\",\\"key\\":\\"sellingPrice\\",\\"position\\":\\"left\\",\\"order\\":11},{\\"label\\":\\"Weight\\",\\"key\\":\\"product_Weight\\",\\"position\\":\\"left\\",\\"order\\":12},{\\"label\\":\\"Size\\",\\"key\\":\\"product_Size\\",\\"position\\":\\"left\\",\\"order\\":13},{\\"label\\":\\"Sub Category\\",\\"key\\":\\"product_sub_category_custom\\",\\"position\\":\\"left\\",\\"order\\":14},{\\"label\\":\\"Discount\\",\\"key\\":\\"product_discount_range_custom\\",\\"position\\":\\"left\\",\\"order\\":15},{\\"label\\":\\"Featured\\",\\"key\\":\\"product_featured_filters_custom\\",\\"position\\":\\"left\\",\\"order\\":16}],\\"categoryDisplay\\":\\"list\\",\\"leftFacets\\":{\\"collapsible\\":false,\\"defaultCollapsed\\":false,\\"firstLeftDefaultOpened\\":true},\\"filtersButtonMobile\\":{\\"position\\":\\"top\\",\\"offset\\":5}},\\"sorts\\":{\\"configs\\":[{\\"label\\":\\"Featured\\",\\"field\\":\\"relevance\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Best selling\\",\\"field\\":\\"product_wizzy-best-selling_sortOrder:float\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, A-Z\\",\\"field\\":\\"name\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, Z-A\\",\\"field\\":\\"name\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Price, low to high\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Price, high to low\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Newest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Oldest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"asc\\"}],\\"addBestSellingAsSecondSort\\":false,\\"bestSellingCategoryHandle\\":\\"wizzy-best-selling\\"},\\"swatches\\":{\\"configs\\":[{\\"key\\":\\"product_Size\\"},{\\"key\\":\\"product_Pack Size\\"},{\\"key\\":\\"product_Weight\\"},{\\"key\\":\\"product_Capacity\\"}]},\\"pagination\\":{\\"type\\":\\"infinite_scroll\\",\\"moveToTopWidget\\":{\\"add\\":false}},\\"noProductsFound\\":{\\"showProducts\\":true,\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"productsCount\\":24,\\"categories\\":[\\"bestselling-items\\"]}}}},\\"view\\":{\\"domSelector\\":\\".wizzy-main-content\\",\\"noProductsFoundDOM\\":\\".wizzy-main-content\\",\\"templates\\":{\\"literals\\":{\\"emptyCategoryPageTitle\\":\\"We couldn\\'t find any Products for this Collection!\\",\\"emptySearchResultPageTitle\\":\\"Oops! We couldn’t fetch anything for\\",\\"emptySearchResultPageSubTitle\\":\\"Try another search, or explore some of our most-loved picks\\"},\\"summary\\":\\"#wizzy-search-summary\\",\\"wrapper\\":\\"#wizzy-search-wrapper\\",\\"results\\":\\"#wizzy-search-results\\",\\"product\\":\\"#wizzy-search-results-product\\",\\"emptyResults\\":\\"#wizzy-search-empty-results\\",\\"emptyCollectionResults\\":\\"#wizzy-collection-empty-results\\",\\"facets\\":{\\"common\\":\\"#wizzy-facet-block\\",\\"item\\":\\"#wizzy-facet-item-common\\",\\"rangeItem\\":\\"#wizzy-facet-range-item\\",\\"commonRangeAboveItem\\":\\"#wizzy-facet-range-above-item\\",\\"categoryItem\\":\\"#wizzy-facet-category-item\\",\\"selectedItem\\":\\"#wizzy-selected-facet-item-common\\",\\"selectedCommon\\":\\"#wizzy-selected-facets-block\\",\\"gridFilterCommon\\":\\"#wizzy-grid-facet-block\\"},\\"pagination\\":\\"#wizzy-search-pagination\\",\\"sort\\":\\"#wizzy-search-sort\\"}}},\\"common\\":{\\"isLazyInit\\":false,\\"isOnLoadDOMInit\\":true,\\"lazyDOMConfig\\":{\\"searchInputIdentifiers\\":[{\\"dom\\":\\".wz-for-desktop .wz-search-input, #search_mini_form .input-text\\",\\"type\\":\\"text\\"}],\\"contentDOMIdentifiers\\":[\\"#MainContent\\",\\".main-content\\"],\\"identifiersToClickOnSearch\\":[\\".search-modal__content .modal__close-button\\"],\\"identifiersToHideOnSearch\\":[]},\\"isOnCategoryPage\\":false,\\"isOnCategoryListing\\":false,\\"isOnProductViewPage\\":false,\\"hasToReplaceCollectionPages\\":false,\\"useCollectionHandleAsId\\":true,\\"executeSearchOn404\\":false,\\"categoryUrlKey\\":\\"\\",\\"currentProductId\\":\\"\\",\\"view\\":{\\"templating\\":{\\"mustache\\":{\\"delimiters\\":[\\"[[\\",\\"]]\\"]}},\\"templates\\":{\\"progress\\":\\"#wizzy-progress\\",\\"promotionBanner\\":\\"#wizzy-promotion-banner\\",\\"select\\":\\"#wizzy-common-select\\",\\"literals\\":{\\"sortBy\\":\\"Sort By\\"}}},\\"templateAttributes\\":[]},\\"autocomplete\\":{\\"enabled\\":true,\\"searchBar\\":{\\"hasAnimatedPlaceholders\\":true,\\"animatedPlaceholders\\":[\\"Search for Dog Food\\",\\"Search for Cat Food\\",\\"Search for Shampoos\\",\\"Search for Sweaters\\",\\"Search for Dog Treats\\"]},\\"configs\\":{\\"general\\":{\\"openCategoryPage\\":true},\\"defaultBehaviour\\":{\\"suggestions\\":{\\"enabled\\":true,\\"displayRecent\\":true,\\"displayTrending\\":false,\\"defaultPool\\":[{\\"value\\":\\"Ice Cream\\",\\"valueHighlighted\\":\\"Ice Cream\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Wet Food\\",\\"valueHighlighted\\":\\"Dog Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Wet Food\\",\\"valueHighlighted\\":\\"Cat Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Raincoats\\",\\"valueHighlighted\\":\\"Raincoats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Bone Broth\\",\\"valueHighlighted\\":\\"Bone Broth\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Treats\\",\\"valueHighlighted\\":\\"Cat Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Treats\\",\\"valueHighlighted\\":\\"Dog Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Bowls\\",\\"valueHighlighted\\":\\"Dog Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Bowls\\",\\"valueHighlighted\\":\\"Cat Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"}]},\\"topProducts\\":{\\"enabled\\":false,\\"displayRecent\\":\\"false\\",\\"displayTrending\\":\\"false\\",\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"categories\\":[\\"bestselling-items\\"],\\"productsCount\\":6}}}}},\\"menu\\":{\\"suggestionsCount\\":6,\\"alignment\\":\\"left\\",\\"noResultsBehaviour\\":\\"hide_menu\\",\\"noResultsText\\":\\"No results found.\\",\\"sections\\":[\\"categories\\"],\\"firstSection\\":\\"categories\\",\\"categories\\":{\\"title\\":\\"Trending at HPC\\"},\\"others\\":{\\"title\\":\\"Trending Searches\\"},\\"brands\\":{\\"title\\":\\"Brands\\"},\\"view\\":{\\"menu\\":\\".wizzy-autocomplete-wrapper\\",\\"selectable\\":\\"selectable\\",\\"searchterm\\":\\"searchterm\\",\\"position\\":\\"left\\",\\"text-wrapper\\":\\".autocomplete-text-wrapper\\",\\"wrapper\\":\\".wizzy-body-end-wrapper\\",\\"topProductsBlock\\":\\".wizzy-autocomplete-top-products\\",\\"suggestionLink\\":\\".autocomplete-link\\",\\"suggestionLabel\\":\\".wizzy-autocomplete-label\\",\\"templates\\":{\\"wrapper\\":\\"#wizzy-autocomplete-wrapper\\",\\"suggestions\\":\\"#wizzy-autocomplete-suggestions\\",\\"products\\":\\"#wizzy-autocomplete-topproducts\\"}}},\\"topProducts\\":{\\"suggestTopProduts\\":true,\\"count\\":4,\\"title\\":\\"Top Products\\"},\\"pages\\":{\\"title\\":\\"Pages\\"},\\"recentSearches\\":{\\"title\\":\\"Recent Search\\"},\\"trendingSearches\\":{\\"title\\":\\"Trending Searches\\"}},\\"pageStore\\":[],\\"store\\":{\\"currency\\":{\\"code\\":\\"USD\\",\\"symbol\\":\\"\$\\"}},\\"analytics\\":{\\"enabled\\":true,\\"generateEvents\\":true,\\"configs\\":{\\"general\\":[]},\\"endpoints\\":{\\"clicks\\":\\"https://shopify-app.wizzy.ai/api/events/track\\",\\"sessions\\":\\"\\",\\"views\\":\\"\\",\\"conversions\\":\\"https://shopify-app.wizzy.ai/api/events/track\\"}},\\"filters\\":{\\"configs\\":{\\"keepOpenedInMobileAfterApply\\":false,\\"displayAsDrawer\\":true,\\"drawerPosition\\":\\"right\\",\\"layout\\":\\"v2\\",\\"vals\\":{\\"product_Weight\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"60 g\\",\\"70 g\\",\\"100 g\\",\\"105 g\\",\\"150 g\\",\\"200 g\\",\\"250 g\\",\\"270 g\\",\\"300 g\\",\\"320 g\\",\\"340 g\\",\\"370 g\\",\\"400 g\\",\\"420 g\\",\\"450 g\\",\\"480 g\\",\\"500 g\\",\\"525 g\\",\\"800 g\\",\\"850 g\\",\\"1 kg\\",\\"1.1 kg\\",\\"1.2 kg\\",\\"1.5 kg\\",\\"1.8 kg\\",\\"2 kg\\",\\"2.1 kg\\",\\"2.5 kg\\",\\"2.8 kg\\",\\"3 kg\\",\\"3.5 kg\\",\\"4 kg\\",\\"4.3 kg\\",\\"4.5 kg\\",\\"5 kg\\",\\"5.4 kg\\",\\"5.5 kg\\",\\"5.6 kg\\",\\"6 kg\\",\\"6.5 kg\\",\\"6.8 kg\\",\\"7 kg\\",\\"7.5 kg\\",\\"8 kg\\",\\"8.6 kg\\",\\"9.7 kg\\",\\"10 kg\\",\\"11 kg\\",\\"11.4 kg\\",\\"12 kg\\",\\"12.2 kg\\",\\"14 kg\\",\\"14.5 kg\\",\\"15 kg\\",\\"17 kg\\",\\"17.2 kg\\",\\"18 kg\\",\\"20 kg\\",\\"12 + 3 kg\\"]},\\"product_Size\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"XXS\\",\\"XS\\",\\"XS/S\\",\\"S\\",\\"S/M\\",\\"M\\",\\"M/L\\",\\"L\\",\\"L/XL\\",\\"XL\\",\\"XXL\\",\\"3XL\\",\\"4XL\\",\\"5XL\\",\\"6XL\\",\\"3.5 cm\\",\\"4 cm\\",\\"4.0 cm\\",\\"4.5 cm\\",\\"5 cm\\",\\"5.7 cm\\",\\"6 cm\\",\\"6.4 cm\\",\\"7 cm\\",\\"7.5 cm\\",\\"8 cm\\",\\"10 cm\\",\\"12 cm\\",\\"15 cm\\",\\"23 cm\\",\\"24 cm\\",\\"26 cm\\",\\"28 cm\\",\\"30 cm\\",\\"37 cm\\",\\"47 cm\\",\\"120 cm\\",\\"160 cm\\",\\"16x24 cm\\",\\"18x24 cm\\",\\"45x60 cm\\",\\"60x60 cm\\",\\"90x60 cm\\",\\"2.5 Feet\\",\\"3.5 Feet\\",\\"21 Inches\\",\\"28 Inches\\",\\"32 Inches\\",\\"40 Inches\\",\\"48 Inches\\",\\"31 x 24 inches\\",\\"39 x 31 inches\\",\\"1.40m X 1.45m\\",\\"1.45m X 1.60m\\",\\"107 X 72 X 79 cm\\",\\"10L\\",\\"118 X 77 X 84 cm\\",\\"12 X 12 X 21 inches\\",\\"17 x 12 x 5 inches\\",\\"19 X 10 X 11 inches\\",\\"20 x 14 x 5 inches\\",\\"31 x 22 x 24 in\\",\\"37 x 24 x 27 in\\",\\"43 x 28 x 31 in\\",\\"46 x 30 x 34 in\\",\\"5L\\",\\"76 X 48 X 53 cm\\",\\"91 X 57 X 62 cm\\",\\"L-75g\\",\\"L-90g\\",\\"L/XXL\\",\\"M-55g\\",\\"M-60g\\",\\"Pack Of 1\\",\\"Pack Of 2\\",\\"Pack Of 3\\",\\"Pack Of 4\\",\\"Pack Of 5\\",\\"Pack Of 12\\",\\"Pack Of 14\\",\\"Pack Of 24\\",\\"Pack Of 28\\",\\"Pack Of 42\\",\\"Pack Of 48\\",\\"Pack Of 56\\",\\"Pack Of 96\\",\\"Pack Of 98\\",\\"S-25g\\",\\"XL-110g\\",\\"XL/XXL\\"]}}},\\"view\\":{\\"templates\\":{\\"literals\\":{\\"gridMoreButton\\":\\"More +\\",\\"gridLessButton\\":\\"Less -\\"}}}},\\"gridFilters\\":{\\"enabled\\":true,\\"filters\\":[{\\"key\\":\\"product_veg_non_veg_custom\\",\\"question\\":\\"Do you want Veg items or Non-Veg items?\\",\\"after\\":{\\"web\\":8,\\"mobile\\":8}},{\\"key\\":\\"brands\\",\\"question\\":\\"Pick your Favourite Brand:\\",\\"after\\":{\\"web\\":16,\\"mobile\\":16}},{\\"key\\":\\"product_shop_by_custom\\",\\"question\\":\\"You want products for Dog or Cat?\\",\\"after\\":{\\"web\\":24,\\"mobile\\":24}},{\\"key\\":\\"product_life_stage_custom\\",\\"question\\":\\"How old is your pet?\\",\\"after\\":{\\"web\\":32,\\"mobile\\":32}},{\\"key\\":\\"product_product_type\\",\\"question\\":\\"Filter by Product Type:\\",\\"after\\":{\\"web\\":40,\\"mobile\\":40}},{\\"key\\":\\"product_colour_custom\\",\\"question\\":\\"Refine by Color:\\",\\"after\\":{\\"web\\":48,\\"mobile\\":48}},{\\"key\\":\\"product_print_pattern_custom\\",\\"question\\":\\"Filter by: Print & Pattern\\",\\"after\\":{\\"web\\":56,\\"mobile\\":56}},{\\"key\\":\\"product_sub_category_custom\\",\\"question\\":\\"Refine by Sub Category:\\",\\"after\\":{\\"web\\":64,\\"mobile\\":64}}],\\"configs\\":{\\"maxVisibleItems\\":{\\"desktop\\":10,\\"mobile\\":10}}}}');
            return defaultConfig.search.configs.sorts.configs;
        }

        var getWizzyConfiguredFiltersOptions = function() {
            let defaultConfig = JSON.parse('{\\"credentials\\":{\\"apiKey\\":\\"c1FNWE5HN2lTKzQ5enlUanVTZzVSOG14aGExeDFLbzNGZHR0UGRPT3Jxb0t0NDJDWFdVa2JVN251QklyamlUUDlKT3Zpd1Q3WlFQOW1CQ0Q5ajMxUHB6bWp6ZVRGcGxSNGhZNHI5WXI1cVk9\\",\\"storeId\\":\\"33381c500af811f19e330a0c8095feae\\"},\\"search\\":{\\"addToCart\\":{\\"data\\":[],\\"display\\":true,\\"method\\":\\"ajax\\"},\\"quickView\\":{\\"data\\":[],\\"display\\":false},\\"tileView\\":{\\"display\\":false},\\"addToWishlist\\":{\\"data\\":[],\\"display\\":true},\\"enabled\\":true,\\"input\\":{\\"dom\\":\\".wizzy-search-input\\",\\"placeholder\\":\\"Search entire store here...\\"},\\"configs\\":{\\"general\\":{\\"dom\\":\\".wizzy-main-content\\",\\"searchEndpoint\\":\\"/pages/search\\",\\"noOfProducts\\":24,\\"includeOutOfStock\\":true,\\"displayAllVariants\\":false,\\"behaviour\\":\\"on_form_submmission\\",\\"formSubmissionBehaviour\\":\\"redirect_page\\",\\"variantsGroupBy\\":\\"\\"},\\"facets\\":{\\"configs\\":[{\\"label\\":\\"Veg/Non-Veg\\",\\"key\\":\\"product_veg_non_veg_custom\\",\\"position\\":\\"left\\",\\"order\\":1},{\\"label\\":\\"Brand\\",\\"key\\":\\"brands\\",\\"position\\":\\"left\\",\\"order\\":2},{\\"label\\":\\"Dog/Cat\\",\\"key\\":\\"product_shop_by_custom\\",\\"position\\":\\"left\\",\\"order\\":3},{\\"label\\":\\"Life Stage\\",\\"key\\":\\"product_life_stage_custom\\",\\"position\\":\\"left\\",\\"order\\":4},{\\"label\\":\\"Breed Size\\",\\"key\\":\\"product_breed_size_custom\\",\\"position\\":\\"left\\",\\"order\\":5},{\\"label\\":\\"Product Type\\",\\"key\\":\\"product_product_type\\",\\"position\\":\\"left\\",\\"order\\":6},{\\"label\\":\\"Special Diet\\",\\"key\\":\\"product_special_diet_custom\\",\\"position\\":\\"left\\",\\"order\\":7},{\\"label\\":\\"Protein Source\\",\\"key\\":\\"product_protein_type_custom\\",\\"position\\":\\"left\\",\\"order\\":8},{\\"label\\":\\"Colour\\",\\"key\\":\\"product_colour_custom\\",\\"position\\":\\"left\\",\\"order\\":9},{\\"label\\":\\"Print & Pattern\\",\\"key\\":\\"product_print_pattern_custom\\",\\"position\\":\\"left\\",\\"order\\":10},{\\"label\\":\\"Price\\",\\"key\\":\\"sellingPrice\\",\\"position\\":\\"left\\",\\"order\\":11},{\\"label\\":\\"Weight\\",\\"key\\":\\"product_Weight\\",\\"position\\":\\"left\\",\\"order\\":12},{\\"label\\":\\"Size\\",\\"key\\":\\"product_Size\\",\\"position\\":\\"left\\",\\"order\\":13},{\\"label\\":\\"Sub Category\\",\\"key\\":\\"product_sub_category_custom\\",\\"position\\":\\"left\\",\\"order\\":14},{\\"label\\":\\"Discount\\",\\"key\\":\\"product_discount_range_custom\\",\\"position\\":\\"left\\",\\"order\\":15},{\\"label\\":\\"Featured\\",\\"key\\":\\"product_featured_filters_custom\\",\\"position\\":\\"left\\",\\"order\\":16}],\\"categoryDisplay\\":\\"list\\",\\"leftFacets\\":{\\"collapsible\\":false,\\"defaultCollapsed\\":false,\\"firstLeftDefaultOpened\\":true},\\"filtersButtonMobile\\":{\\"position\\":\\"top\\",\\"offset\\":5}},\\"sorts\\":{\\"configs\\":[{\\"label\\":\\"Featured\\",\\"field\\":\\"relevance\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Best selling\\",\\"field\\":\\"product_wizzy-best-selling_sortOrder:float\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, A-Z\\",\\"field\\":\\"name\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, Z-A\\",\\"field\\":\\"name\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Price, low to high\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Price, high to low\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Newest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Oldest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"asc\\"}],\\"addBestSellingAsSecondSort\\":false,\\"bestSellingCategoryHandle\\":\\"wizzy-best-selling\\"},\\"swatches\\":{\\"configs\\":[{\\"key\\":\\"product_Size\\"},{\\"key\\":\\"product_Pack Size\\"},{\\"key\\":\\"product_Weight\\"},{\\"key\\":\\"product_Capacity\\"}]},\\"pagination\\":{\\"type\\":\\"infinite_scroll\\",\\"moveToTopWidget\\":{\\"add\\":false}},\\"noProductsFound\\":{\\"showProducts\\":true,\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"productsCount\\":24,\\"categories\\":[\\"bestselling-items\\"]}}}},\\"view\\":{\\"domSelector\\":\\".wizzy-main-content\\",\\"noProductsFoundDOM\\":\\".wizzy-main-content\\",\\"templates\\":{\\"literals\\":{\\"emptyCategoryPageTitle\\":\\"We couldn\\'t find any Products for this Collection!\\",\\"emptySearchResultPageTitle\\":\\"Oops! We couldn’t fetch anything for\\",\\"emptySearchResultPageSubTitle\\":\\"Try another search, or explore some of our most-loved picks\\"},\\"summary\\":\\"#wizzy-search-summary\\",\\"wrapper\\":\\"#wizzy-search-wrapper\\",\\"results\\":\\"#wizzy-search-results\\",\\"product\\":\\"#wizzy-search-results-product\\",\\"emptyResults\\":\\"#wizzy-search-empty-results\\",\\"emptyCollectionResults\\":\\"#wizzy-collection-empty-results\\",\\"facets\\":{\\"common\\":\\"#wizzy-facet-block\\",\\"item\\":\\"#wizzy-facet-item-common\\",\\"rangeItem\\":\\"#wizzy-facet-range-item\\",\\"commonRangeAboveItem\\":\\"#wizzy-facet-range-above-item\\",\\"categoryItem\\":\\"#wizzy-facet-category-item\\",\\"selectedItem\\":\\"#wizzy-selected-facet-item-common\\",\\"selectedCommon\\":\\"#wizzy-selected-facets-block\\",\\"gridFilterCommon\\":\\"#wizzy-grid-facet-block\\"},\\"pagination\\":\\"#wizzy-search-pagination\\",\\"sort\\":\\"#wizzy-search-sort\\"}}},\\"common\\":{\\"isLazyInit\\":false,\\"isOnLoadDOMInit\\":true,\\"lazyDOMConfig\\":{\\"searchInputIdentifiers\\":[{\\"dom\\":\\".wz-for-desktop .wz-search-input, #search_mini_form .input-text\\",\\"type\\":\\"text\\"}],\\"contentDOMIdentifiers\\":[\\"#MainContent\\",\\".main-content\\"],\\"identifiersToClickOnSearch\\":[\\".search-modal__content .modal__close-button\\"],\\"identifiersToHideOnSearch\\":[]},\\"isOnCategoryPage\\":false,\\"isOnCategoryListing\\":false,\\"isOnProductViewPage\\":false,\\"hasToReplaceCollectionPages\\":false,\\"useCollectionHandleAsId\\":true,\\"executeSearchOn404\\":false,\\"categoryUrlKey\\":\\"\\",\\"currentProductId\\":\\"\\",\\"view\\":{\\"templating\\":{\\"mustache\\":{\\"delimiters\\":[\\"[[\\",\\"]]\\"]}},\\"templates\\":{\\"progress\\":\\"#wizzy-progress\\",\\"promotionBanner\\":\\"#wizzy-promotion-banner\\",\\"select\\":\\"#wizzy-common-select\\",\\"literals\\":{\\"sortBy\\":\\"Sort By\\"}}},\\"templateAttributes\\":[]},\\"autocomplete\\":{\\"enabled\\":true,\\"searchBar\\":{\\"hasAnimatedPlaceholders\\":true,\\"animatedPlaceholders\\":[\\"Search for Dog Food\\",\\"Search for Cat Food\\",\\"Search for Shampoos\\",\\"Search for Sweaters\\",\\"Search for Dog Treats\\"]},\\"configs\\":{\\"general\\":{\\"openCategoryPage\\":true},\\"defaultBehaviour\\":{\\"suggestions\\":{\\"enabled\\":true,\\"displayRecent\\":true,\\"displayTrending\\":false,\\"defaultPool\\":[{\\"value\\":\\"Ice Cream\\",\\"valueHighlighted\\":\\"Ice Cream\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Wet Food\\",\\"valueHighlighted\\":\\"Dog Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Wet Food\\",\\"valueHighlighted\\":\\"Cat Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Raincoats\\",\\"valueHighlighted\\":\\"Raincoats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Bone Broth\\",\\"valueHighlighted\\":\\"Bone Broth\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Treats\\",\\"valueHighlighted\\":\\"Cat Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Treats\\",\\"valueHighlighted\\":\\"Dog Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Bowls\\",\\"valueHighlighted\\":\\"Dog Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Bowls\\",\\"valueHighlighted\\":\\"Cat Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"}]},\\"topProducts\\":{\\"enabled\\":false,\\"displayRecent\\":\\"false\\",\\"displayTrending\\":\\"false\\",\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"categories\\":[\\"bestselling-items\\"],\\"productsCount\\":6}}}}},\\"menu\\":{\\"suggestionsCount\\":6,\\"alignment\\":\\"left\\",\\"noResultsBehaviour\\":\\"hide_menu\\",\\"noResultsText\\":\\"No results found.\\",\\"sections\\":[\\"categories\\"],\\"firstSection\\":\\"categories\\",\\"categories\\":{\\"title\\":\\"Trending at HPC\\"},\\"others\\":{\\"title\\":\\"Trending Searches\\"},\\"brands\\":{\\"title\\":\\"Brands\\"},\\"view\\":{\\"menu\\":\\".wizzy-autocomplete-wrapper\\",\\"selectable\\":\\"selectable\\",\\"searchterm\\":\\"searchterm\\",\\"position\\":\\"left\\",\\"text-wrapper\\":\\".autocomplete-text-wrapper\\",\\"wrapper\\":\\".wizzy-body-end-wrapper\\",\\"topProductsBlock\\":\\".wizzy-autocomplete-top-products\\",\\"suggestionLink\\":\\".autocomplete-link\\",\\"suggestionLabel\\":\\".wizzy-autocomplete-label\\",\\"templates\\":{\\"wrapper\\":\\"#wizzy-autocomplete-wrapper\\",\\"suggestions\\":\\"#wizzy-autocomplete-suggestions\\",\\"products\\":\\"#wizzy-autocomplete-topproducts\\"}}},\\"topProducts\\":{\\"suggestTopProduts\\":true,\\"count\\":4,\\"title\\":\\"Top Products\\"},\\"pages\\":{\\"title\\":\\"Pages\\"},\\"recentSearches\\":{\\"title\\":\\"Recent Search\\"},\\"trendingSearches\\":{\\"title\\":\\"Trending Searches\\"}},\\"pageStore\\":[],\\"store\\":{\\"currency\\":{\\"code\\":\\"USD\\",\\"symbol\\":\\"\$\\"}},\\"analytics\\":{\\"enabled\\":true,\\"generateEvents\\":true,\\"configs\\":{\\"general\\":[]},\\"endpoints\\":{\\"clicks\\":\\"https://shopify-app.wizzy.ai/api/events/track\\",\\"sessions\\":\\"\\",\\"views\\":\\"\\",\\"conversions\\":\\"https://shopify-app.wizzy.ai/api/events/track\\"}},\\"filters\\":{\\"configs\\":{\\"keepOpenedInMobileAfterApply\\":false,\\"displayAsDrawer\\":true,\\"drawerPosition\\":\\"right\\",\\"layout\\":\\"v2\\",\\"vals\\":{\\"product_Weight\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"60 g\\",\\"70 g\\",\\"100 g\\",\\"105 g\\",\\"150 g\\",\\"200 g\\",\\"250 g\\",\\"270 g\\",\\"300 g\\",\\"320 g\\",\\"340 g\\",\\"370 g\\",\\"400 g\\",\\"420 g\\",\\"450 g\\",\\"480 g\\",\\"500 g\\",\\"525 g\\",\\"800 g\\",\\"850 g\\",\\"1 kg\\",\\"1.1 kg\\",\\"1.2 kg\\",\\"1.5 kg\\",\\"1.8 kg\\",\\"2 kg\\",\\"2.1 kg\\",\\"2.5 kg\\",\\"2.8 kg\\",\\"3 kg\\",\\"3.5 kg\\",\\"4 kg\\",\\"4.3 kg\\",\\"4.5 kg\\",\\"5 kg\\",\\"5.4 kg\\",\\"5.5 kg\\",\\"5.6 kg\\",\\"6 kg\\",\\"6.5 kg\\",\\"6.8 kg\\",\\"7 kg\\",\\"7.5 kg\\",\\"8 kg\\",\\"8.6 kg\\",\\"9.7 kg\\",\\"10 kg\\",\\"11 kg\\",\\"11.4 kg\\",\\"12 kg\\",\\"12.2 kg\\",\\"14 kg\\",\\"14.5 kg\\",\\"15 kg\\",\\"17 kg\\",\\"17.2 kg\\",\\"18 kg\\",\\"20 kg\\",\\"12 + 3 kg\\"]},\\"product_Size\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"XXS\\",\\"XS\\",\\"XS/S\\",\\"S\\",\\"S/M\\",\\"M\\",\\"M/L\\",\\"L\\",\\"L/XL\\",\\"XL\\",\\"XXL\\",\\"3XL\\",\\"4XL\\",\\"5XL\\",\\"6XL\\",\\"3.5 cm\\",\\"4 cm\\",\\"4.0 cm\\",\\"4.5 cm\\",\\"5 cm\\",\\"5.7 cm\\",\\"6 cm\\",\\"6.4 cm\\",\\"7 cm\\",\\"7.5 cm\\",\\"8 cm\\",\\"10 cm\\",\\"12 cm\\",\\"15 cm\\",\\"23 cm\\",\\"24 cm\\",\\"26 cm\\",\\"28 cm\\",\\"30 cm\\",\\"37 cm\\",\\"47 cm\\",\\"120 cm\\",\\"160 cm\\",\\"16x24 cm\\",\\"18x24 cm\\",\\"45x60 cm\\",\\"60x60 cm\\",\\"90x60 cm\\",\\"2.5 Feet\\",\\"3.5 Feet\\",\\"21 Inches\\",\\"28 Inches\\",\\"32 Inches\\",\\"40 Inches\\",\\"48 Inches\\",\\"31 x 24 inches\\",\\"39 x 31 inches\\",\\"1.40m X 1.45m\\",\\"1.45m X 1.60m\\",\\"107 X 72 X 79 cm\\",\\"10L\\",\\"118 X 77 X 84 cm\\",\\"12 X 12 X 21 inches\\",\\"17 x 12 x 5 inches\\",\\"19 X 10 X 11 inches\\",\\"20 x 14 x 5 inches\\",\\"31 x 22 x 24 in\\",\\"37 x 24 x 27 in\\",\\"43 x 28 x 31 in\\",\\"46 x 30 x 34 in\\",\\"5L\\",\\"76 X 48 X 53 cm\\",\\"91 X 57 X 62 cm\\",\\"L-75g\\",\\"L-90g\\",\\"L/XXL\\",\\"M-55g\\",\\"M-60g\\",\\"Pack Of 1\\",\\"Pack Of 2\\",\\"Pack Of 3\\",\\"Pack Of 4\\",\\"Pack Of 5\\",\\"Pack Of 12\\",\\"Pack Of 14\\",\\"Pack Of 24\\",\\"Pack Of 28\\",\\"Pack Of 42\\",\\"Pack Of 48\\",\\"Pack Of 56\\",\\"Pack Of 96\\",\\"Pack Of 98\\",\\"S-25g\\",\\"XL-110g\\",\\"XL/XXL\\"]}}},\\"view\\":{\\"templates\\":{\\"literals\\":{\\"gridMoreButton\\":\\"More +\\",\\"gridLessButton\\":\\"Less -\\"}}}},\\"gridFilters\\":{\\"enabled\\":true,\\"filters\\":[{\\"key\\":\\"product_veg_non_veg_custom\\",\\"question\\":\\"Do you want Veg items or Non-Veg items?\\",\\"after\\":{\\"web\\":8,\\"mobile\\":8}},{\\"key\\":\\"brands\\",\\"question\\":\\"Pick your Favourite Brand:\\",\\"after\\":{\\"web\\":16,\\"mobile\\":16}},{\\"key\\":\\"product_shop_by_custom\\",\\"question\\":\\"You want products for Dog or Cat?\\",\\"after\\":{\\"web\\":24,\\"mobile\\":24}},{\\"key\\":\\"product_life_stage_custom\\",\\"question\\":\\"How old is your pet?\\",\\"after\\":{\\"web\\":32,\\"mobile\\":32}},{\\"key\\":\\"product_product_type\\",\\"question\\":\\"Filter by Product Type:\\",\\"after\\":{\\"web\\":40,\\"mobile\\":40}},{\\"key\\":\\"product_colour_custom\\",\\"question\\":\\"Refine by Color:\\",\\"after\\":{\\"web\\":48,\\"mobile\\":48}},{\\"key\\":\\"product_print_pattern_custom\\",\\"question\\":\\"Filter by: Print & Pattern\\",\\"after\\":{\\"web\\":56,\\"mobile\\":56}},{\\"key\\":\\"product_sub_category_custom\\",\\"question\\":\\"Refine by Sub Category:\\",\\"after\\":{\\"web\\":64,\\"mobile\\":64}}],\\"configs\\":{\\"maxVisibleItems\\":{\\"desktop\\":10,\\"mobile\\":10}}}}');
            return defaultConfig.search.configs.facets.configs;
        }

        var getWizzyConfiguredFiltersValsOptions = function() {
            let defaultConfig = JSON.parse('{\\"credentials\\":{\\"apiKey\\":\\"c1FNWE5HN2lTKzQ5enlUanVTZzVSOG14aGExeDFLbzNGZHR0UGRPT3Jxb0t0NDJDWFdVa2JVN251QklyamlUUDlKT3Zpd1Q3WlFQOW1CQ0Q5ajMxUHB6bWp6ZVRGcGxSNGhZNHI5WXI1cVk9\\",\\"storeId\\":\\"33381c500af811f19e330a0c8095feae\\"},\\"search\\":{\\"addToCart\\":{\\"data\\":[],\\"display\\":true,\\"method\\":\\"ajax\\"},\\"quickView\\":{\\"data\\":[],\\"display\\":false},\\"tileView\\":{\\"display\\":false},\\"addToWishlist\\":{\\"data\\":[],\\"display\\":true},\\"enabled\\":true,\\"input\\":{\\"dom\\":\\".wizzy-search-input\\",\\"placeholder\\":\\"Search entire store here...\\"},\\"configs\\":{\\"general\\":{\\"dom\\":\\".wizzy-main-content\\",\\"searchEndpoint\\":\\"/pages/search\\",\\"noOfProducts\\":24,\\"includeOutOfStock\\":true,\\"displayAllVariants\\":false,\\"behaviour\\":\\"on_form_submmission\\",\\"formSubmissionBehaviour\\":\\"redirect_page\\",\\"variantsGroupBy\\":\\"\\"},\\"facets\\":{\\"configs\\":[{\\"label\\":\\"Veg/Non-Veg\\",\\"key\\":\\"product_veg_non_veg_custom\\",\\"position\\":\\"left\\",\\"order\\":1},{\\"label\\":\\"Brand\\",\\"key\\":\\"brands\\",\\"position\\":\\"left\\",\\"order\\":2},{\\"label\\":\\"Dog/Cat\\",\\"key\\":\\"product_shop_by_custom\\",\\"position\\":\\"left\\",\\"order\\":3},{\\"label\\":\\"Life Stage\\",\\"key\\":\\"product_life_stage_custom\\",\\"position\\":\\"left\\",\\"order\\":4},{\\"label\\":\\"Breed Size\\",\\"key\\":\\"product_breed_size_custom\\",\\"position\\":\\"left\\",\\"order\\":5},{\\"label\\":\\"Product Type\\",\\"key\\":\\"product_product_type\\",\\"position\\":\\"left\\",\\"order\\":6},{\\"label\\":\\"Special Diet\\",\\"key\\":\\"product_special_diet_custom\\",\\"position\\":\\"left\\",\\"order\\":7},{\\"label\\":\\"Protein Source\\",\\"key\\":\\"product_protein_type_custom\\",\\"position\\":\\"left\\",\\"order\\":8},{\\"label\\":\\"Colour\\",\\"key\\":\\"product_colour_custom\\",\\"position\\":\\"left\\",\\"order\\":9},{\\"label\\":\\"Print & Pattern\\",\\"key\\":\\"product_print_pattern_custom\\",\\"position\\":\\"left\\",\\"order\\":10},{\\"label\\":\\"Price\\",\\"key\\":\\"sellingPrice\\",\\"position\\":\\"left\\",\\"order\\":11},{\\"label\\":\\"Weight\\",\\"key\\":\\"product_Weight\\",\\"position\\":\\"left\\",\\"order\\":12},{\\"label\\":\\"Size\\",\\"key\\":\\"product_Size\\",\\"position\\":\\"left\\",\\"order\\":13},{\\"label\\":\\"Sub Category\\",\\"key\\":\\"product_sub_category_custom\\",\\"position\\":\\"left\\",\\"order\\":14},{\\"label\\":\\"Discount\\",\\"key\\":\\"product_discount_range_custom\\",\\"position\\":\\"left\\",\\"order\\":15},{\\"label\\":\\"Featured\\",\\"key\\":\\"product_featured_filters_custom\\",\\"position\\":\\"left\\",\\"order\\":16}],\\"categoryDisplay\\":\\"list\\",\\"leftFacets\\":{\\"collapsible\\":false,\\"defaultCollapsed\\":false,\\"firstLeftDefaultOpened\\":true},\\"filtersButtonMobile\\":{\\"position\\":\\"top\\",\\"offset\\":5}},\\"sorts\\":{\\"configs\\":[{\\"label\\":\\"Featured\\",\\"field\\":\\"relevance\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Best selling\\",\\"field\\":\\"product_wizzy-best-selling_sortOrder:float\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, A-Z\\",\\"field\\":\\"name\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, Z-A\\",\\"field\\":\\"name\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Price, low to high\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Price, high to low\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Newest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Oldest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"asc\\"}],\\"addBestSellingAsSecondSort\\":false,\\"bestSellingCategoryHandle\\":\\"wizzy-best-selling\\"},\\"swatches\\":{\\"configs\\":[{\\"key\\":\\"product_Size\\"},{\\"key\\":\\"product_Pack Size\\"},{\\"key\\":\\"product_Weight\\"},{\\"key\\":\\"product_Capacity\\"}]},\\"pagination\\":{\\"type\\":\\"infinite_scroll\\",\\"moveToTopWidget\\":{\\"add\\":false}},\\"noProductsFound\\":{\\"showProducts\\":true,\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"productsCount\\":24,\\"categories\\":[\\"bestselling-items\\"]}}}},\\"view\\":{\\"domSelector\\":\\".wizzy-main-content\\",\\"noProductsFoundDOM\\":\\".wizzy-main-content\\",\\"templates\\":{\\"literals\\":{\\"emptyCategoryPageTitle\\":\\"We couldn\\'t find any Products for this Collection!\\",\\"emptySearchResultPageTitle\\":\\"Oops! We couldn’t fetch anything for\\",\\"emptySearchResultPageSubTitle\\":\\"Try another search, or explore some of our most-loved picks\\"},\\"summary\\":\\"#wizzy-search-summary\\",\\"wrapper\\":\\"#wizzy-search-wrapper\\",\\"results\\":\\"#wizzy-search-results\\",\\"product\\":\\"#wizzy-search-results-product\\",\\"emptyResults\\":\\"#wizzy-search-empty-results\\",\\"emptyCollectionResults\\":\\"#wizzy-collection-empty-results\\",\\"facets\\":{\\"common\\":\\"#wizzy-facet-block\\",\\"item\\":\\"#wizzy-facet-item-common\\",\\"rangeItem\\":\\"#wizzy-facet-range-item\\",\\"commonRangeAboveItem\\":\\"#wizzy-facet-range-above-item\\",\\"categoryItem\\":\\"#wizzy-facet-category-item\\",\\"selectedItem\\":\\"#wizzy-selected-facet-item-common\\",\\"selectedCommon\\":\\"#wizzy-selected-facets-block\\",\\"gridFilterCommon\\":\\"#wizzy-grid-facet-block\\"},\\"pagination\\":\\"#wizzy-search-pagination\\",\\"sort\\":\\"#wizzy-search-sort\\"}}},\\"common\\":{\\"isLazyInit\\":false,\\"isOnLoadDOMInit\\":true,\\"lazyDOMConfig\\":{\\"searchInputIdentifiers\\":[{\\"dom\\":\\".wz-for-desktop .wz-search-input, #search_mini_form .input-text\\",\\"type\\":\\"text\\"}],\\"contentDOMIdentifiers\\":[\\"#MainContent\\",\\".main-content\\"],\\"identifiersToClickOnSearch\\":[\\".search-modal__content .modal__close-button\\"],\\"identifiersToHideOnSearch\\":[]},\\"isOnCategoryPage\\":false,\\"isOnCategoryListing\\":false,\\"isOnProductViewPage\\":false,\\"hasToReplaceCollectionPages\\":false,\\"useCollectionHandleAsId\\":true,\\"executeSearchOn404\\":false,\\"categoryUrlKey\\":\\"\\",\\"currentProductId\\":\\"\\",\\"view\\":{\\"templating\\":{\\"mustache\\":{\\"delimiters\\":[\\"[[\\",\\"]]\\"]}},\\"templates\\":{\\"progress\\":\\"#wizzy-progress\\",\\"promotionBanner\\":\\"#wizzy-promotion-banner\\",\\"select\\":\\"#wizzy-common-select\\",\\"literals\\":{\\"sortBy\\":\\"Sort By\\"}}},\\"templateAttributes\\":[]},\\"autocomplete\\":{\\"enabled\\":true,\\"searchBar\\":{\\"hasAnimatedPlaceholders\\":true,\\"animatedPlaceholders\\":[\\"Search for Dog Food\\",\\"Search for Cat Food\\",\\"Search for Shampoos\\",\\"Search for Sweaters\\",\\"Search for Dog Treats\\"]},\\"configs\\":{\\"general\\":{\\"openCategoryPage\\":true},\\"defaultBehaviour\\":{\\"suggestions\\":{\\"enabled\\":true,\\"displayRecent\\":true,\\"displayTrending\\":false,\\"defaultPool\\":[{\\"value\\":\\"Ice Cream\\",\\"valueHighlighted\\":\\"Ice Cream\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Wet Food\\",\\"valueHighlighted\\":\\"Dog Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Wet Food\\",\\"valueHighlighted\\":\\"Cat Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Raincoats\\",\\"valueHighlighted\\":\\"Raincoats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Bone Broth\\",\\"valueHighlighted\\":\\"Bone Broth\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Treats\\",\\"valueHighlighted\\":\\"Cat Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Treats\\",\\"valueHighlighted\\":\\"Dog Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Bowls\\",\\"valueHighlighted\\":\\"Dog Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Bowls\\",\\"valueHighlighted\\":\\"Cat Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"}]},\\"topProducts\\":{\\"enabled\\":false,\\"displayRecent\\":\\"false\\",\\"displayTrending\\":\\"false\\",\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"categories\\":[\\"bestselling-items\\"],\\"productsCount\\":6}}}}},\\"menu\\":{\\"suggestionsCount\\":6,\\"alignment\\":\\"left\\",\\"noResultsBehaviour\\":\\"hide_menu\\",\\"noResultsText\\":\\"No results found.\\",\\"sections\\":[\\"categories\\"],\\"firstSection\\":\\"categories\\",\\"categories\\":{\\"title\\":\\"Trending at HPC\\"},\\"others\\":{\\"title\\":\\"Trending Searches\\"},\\"brands\\":{\\"title\\":\\"Brands\\"},\\"view\\":{\\"menu\\":\\".wizzy-autocomplete-wrapper\\",\\"selectable\\":\\"selectable\\",\\"searchterm\\":\\"searchterm\\",\\"position\\":\\"left\\",\\"text-wrapper\\":\\".autocomplete-text-wrapper\\",\\"wrapper\\":\\".wizzy-body-end-wrapper\\",\\"topProductsBlock\\":\\".wizzy-autocomplete-top-products\\",\\"suggestionLink\\":\\".autocomplete-link\\",\\"suggestionLabel\\":\\".wizzy-autocomplete-label\\",\\"templates\\":{\\"wrapper\\":\\"#wizzy-autocomplete-wrapper\\",\\"suggestions\\":\\"#wizzy-autocomplete-suggestions\\",\\"products\\":\\"#wizzy-autocomplete-topproducts\\"}}},\\"topProducts\\":{\\"suggestTopProduts\\":true,\\"count\\":4,\\"title\\":\\"Top Products\\"},\\"pages\\":{\\"title\\":\\"Pages\\"},\\"recentSearches\\":{\\"title\\":\\"Recent Search\\"},\\"trendingSearches\\":{\\"title\\":\\"Trending Searches\\"}},\\"pageStore\\":[],\\"store\\":{\\"currency\\":{\\"code\\":\\"USD\\",\\"symbol\\":\\"\$\\"}},\\"analytics\\":{\\"enabled\\":true,\\"generateEvents\\":true,\\"configs\\":{\\"general\\":[]},\\"endpoints\\":{\\"clicks\\":\\"https://shopify-app.wizzy.ai/api/events/track\\",\\"sessions\\":\\"\\",\\"views\\":\\"\\",\\"conversions\\":\\"https://shopify-app.wizzy.ai/api/events/track\\"}},\\"filters\\":{\\"configs\\":{\\"keepOpenedInMobileAfterApply\\":false,\\"displayAsDrawer\\":true,\\"drawerPosition\\":\\"right\\",\\"layout\\":\\"v2\\",\\"vals\\":{\\"product_Weight\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"60 g\\",\\"70 g\\",\\"100 g\\",\\"105 g\\",\\"150 g\\",\\"200 g\\",\\"250 g\\",\\"270 g\\",\\"300 g\\",\\"320 g\\",\\"340 g\\",\\"370 g\\",\\"400 g\\",\\"420 g\\",\\"450 g\\",\\"480 g\\",\\"500 g\\",\\"525 g\\",\\"800 g\\",\\"850 g\\",\\"1 kg\\",\\"1.1 kg\\",\\"1.2 kg\\",\\"1.5 kg\\",\\"1.8 kg\\",\\"2 kg\\",\\"2.1 kg\\",\\"2.5 kg\\",\\"2.8 kg\\",\\"3 kg\\",\\"3.5 kg\\",\\"4 kg\\",\\"4.3 kg\\",\\"4.5 kg\\",\\"5 kg\\",\\"5.4 kg\\",\\"5.5 kg\\",\\"5.6 kg\\",\\"6 kg\\",\\"6.5 kg\\",\\"6.8 kg\\",\\"7 kg\\",\\"7.5 kg\\",\\"8 kg\\",\\"8.6 kg\\",\\"9.7 kg\\",\\"10 kg\\",\\"11 kg\\",\\"11.4 kg\\",\\"12 kg\\",\\"12.2 kg\\",\\"14 kg\\",\\"14.5 kg\\",\\"15 kg\\",\\"17 kg\\",\\"17.2 kg\\",\\"18 kg\\",\\"20 kg\\",\\"12 + 3 kg\\"]},\\"product_Size\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"XXS\\",\\"XS\\",\\"XS/S\\",\\"S\\",\\"S/M\\",\\"M\\",\\"M/L\\",\\"L\\",\\"L/XL\\",\\"XL\\",\\"XXL\\",\\"3XL\\",\\"4XL\\",\\"5XL\\",\\"6XL\\",\\"3.5 cm\\",\\"4 cm\\",\\"4.0 cm\\",\\"4.5 cm\\",\\"5 cm\\",\\"5.7 cm\\",\\"6 cm\\",\\"6.4 cm\\",\\"7 cm\\",\\"7.5 cm\\",\\"8 cm\\",\\"10 cm\\",\\"12 cm\\",\\"15 cm\\",\\"23 cm\\",\\"24 cm\\",\\"26 cm\\",\\"28 cm\\",\\"30 cm\\",\\"37 cm\\",\\"47 cm\\",\\"120 cm\\",\\"160 cm\\",\\"16x24 cm\\",\\"18x24 cm\\",\\"45x60 cm\\",\\"60x60 cm\\",\\"90x60 cm\\",\\"2.5 Feet\\",\\"3.5 Feet\\",\\"21 Inches\\",\\"28 Inches\\",\\"32 Inches\\",\\"40 Inches\\",\\"48 Inches\\",\\"31 x 24 inches\\",\\"39 x 31 inches\\",\\"1.40m X 1.45m\\",\\"1.45m X 1.60m\\",\\"107 X 72 X 79 cm\\",\\"10L\\",\\"118 X 77 X 84 cm\\",\\"12 X 12 X 21 inches\\",\\"17 x 12 x 5 inches\\",\\"19 X 10 X 11 inches\\",\\"20 x 14 x 5 inches\\",\\"31 x 22 x 24 in\\",\\"37 x 24 x 27 in\\",\\"43 x 28 x 31 in\\",\\"46 x 30 x 34 in\\",\\"5L\\",\\"76 X 48 X 53 cm\\",\\"91 X 57 X 62 cm\\",\\"L-75g\\",\\"L-90g\\",\\"L/XXL\\",\\"M-55g\\",\\"M-60g\\",\\"Pack Of 1\\",\\"Pack Of 2\\",\\"Pack Of 3\\",\\"Pack Of 4\\",\\"Pack Of 5\\",\\"Pack Of 12\\",\\"Pack Of 14\\",\\"Pack Of 24\\",\\"Pack Of 28\\",\\"Pack Of 42\\",\\"Pack Of 48\\",\\"Pack Of 56\\",\\"Pack Of 96\\",\\"Pack Of 98\\",\\"S-25g\\",\\"XL-110g\\",\\"XL/XXL\\"]}}},\\"view\\":{\\"templates\\":{\\"literals\\":{\\"gridMoreButton\\":\\"More +\\",\\"gridLessButton\\":\\"Less -\\"}}}},\\"gridFilters\\":{\\"enabled\\":true,\\"filters\\":[{\\"key\\":\\"product_veg_non_veg_custom\\",\\"question\\":\\"Do you want Veg items or Non-Veg items?\\",\\"after\\":{\\"web\\":8,\\"mobile\\":8}},{\\"key\\":\\"brands\\",\\"question\\":\\"Pick your Favourite Brand:\\",\\"after\\":{\\"web\\":16,\\"mobile\\":16}},{\\"key\\":\\"product_shop_by_custom\\",\\"question\\":\\"You want products for Dog or Cat?\\",\\"after\\":{\\"web\\":24,\\"mobile\\":24}},{\\"key\\":\\"product_life_stage_custom\\",\\"question\\":\\"How old is your pet?\\",\\"after\\":{\\"web\\":32,\\"mobile\\":32}},{\\"key\\":\\"product_product_type\\",\\"question\\":\\"Filter by Product Type:\\",\\"after\\":{\\"web\\":40,\\"mobile\\":40}},{\\"key\\":\\"product_colour_custom\\",\\"question\\":\\"Refine by Color:\\",\\"after\\":{\\"web\\":48,\\"mobile\\":48}},{\\"key\\":\\"product_print_pattern_custom\\",\\"question\\":\\"Filter by: Print & Pattern\\",\\"after\\":{\\"web\\":56,\\"mobile\\":56}},{\\"key\\":\\"product_sub_category_custom\\",\\"question\\":\\"Refine by Sub Category:\\",\\"after\\":{\\"web\\":64,\\"mobile\\":64}}],\\"configs\\":{\\"maxVisibleItems\\":{\\"desktop\\":10,\\"mobile\\":10}}}}');
            return (defaultConfig && defaultConfig?.filters?.configs?.vals && typeof defaultConfig.filters.configs.vals !== "undefined") ? defaultConfig.filters.configs.vals : {};
        }

        var getWizzyConfiguredGridFiltersOptions = function() {
            let defaultConfig = JSON.parse('{\\"credentials\\":{\\"apiKey\\":\\"c1FNWE5HN2lTKzQ5enlUanVTZzVSOG14aGExeDFLbzNGZHR0UGRPT3Jxb0t0NDJDWFdVa2JVN251QklyamlUUDlKT3Zpd1Q3WlFQOW1CQ0Q5ajMxUHB6bWp6ZVRGcGxSNGhZNHI5WXI1cVk9\\",\\"storeId\\":\\"33381c500af811f19e330a0c8095feae\\"},\\"search\\":{\\"addToCart\\":{\\"data\\":[],\\"display\\":true,\\"method\\":\\"ajax\\"},\\"quickView\\":{\\"data\\":[],\\"display\\":false},\\"tileView\\":{\\"display\\":false},\\"addToWishlist\\":{\\"data\\":[],\\"display\\":true},\\"enabled\\":true,\\"input\\":{\\"dom\\":\\".wizzy-search-input\\",\\"placeholder\\":\\"Search entire store here...\\"},\\"configs\\":{\\"general\\":{\\"dom\\":\\".wizzy-main-content\\",\\"searchEndpoint\\":\\"/pages/search\\",\\"noOfProducts\\":24,\\"includeOutOfStock\\":true,\\"displayAllVariants\\":false,\\"behaviour\\":\\"on_form_submmission\\",\\"formSubmissionBehaviour\\":\\"redirect_page\\",\\"variantsGroupBy\\":\\"\\"},\\"facets\\":{\\"configs\\":[{\\"label\\":\\"Veg/Non-Veg\\",\\"key\\":\\"product_veg_non_veg_custom\\",\\"position\\":\\"left\\",\\"order\\":1},{\\"label\\":\\"Brand\\",\\"key\\":\\"brands\\",\\"position\\":\\"left\\",\\"order\\":2},{\\"label\\":\\"Dog/Cat\\",\\"key\\":\\"product_shop_by_custom\\",\\"position\\":\\"left\\",\\"order\\":3},{\\"label\\":\\"Life Stage\\",\\"key\\":\\"product_life_stage_custom\\",\\"position\\":\\"left\\",\\"order\\":4},{\\"label\\":\\"Breed Size\\",\\"key\\":\\"product_breed_size_custom\\",\\"position\\":\\"left\\",\\"order\\":5},{\\"label\\":\\"Product Type\\",\\"key\\":\\"product_product_type\\",\\"position\\":\\"left\\",\\"order\\":6},{\\"label\\":\\"Special Diet\\",\\"key\\":\\"product_special_diet_custom\\",\\"position\\":\\"left\\",\\"order\\":7},{\\"label\\":\\"Protein Source\\",\\"key\\":\\"product_protein_type_custom\\",\\"position\\":\\"left\\",\\"order\\":8},{\\"label\\":\\"Colour\\",\\"key\\":\\"product_colour_custom\\",\\"position\\":\\"left\\",\\"order\\":9},{\\"label\\":\\"Print & Pattern\\",\\"key\\":\\"product_print_pattern_custom\\",\\"position\\":\\"left\\",\\"order\\":10},{\\"label\\":\\"Price\\",\\"key\\":\\"sellingPrice\\",\\"position\\":\\"left\\",\\"order\\":11},{\\"label\\":\\"Weight\\",\\"key\\":\\"product_Weight\\",\\"position\\":\\"left\\",\\"order\\":12},{\\"label\\":\\"Size\\",\\"key\\":\\"product_Size\\",\\"position\\":\\"left\\",\\"order\\":13},{\\"label\\":\\"Sub Category\\",\\"key\\":\\"product_sub_category_custom\\",\\"position\\":\\"left\\",\\"order\\":14},{\\"label\\":\\"Discount\\",\\"key\\":\\"product_discount_range_custom\\",\\"position\\":\\"left\\",\\"order\\":15},{\\"label\\":\\"Featured\\",\\"key\\":\\"product_featured_filters_custom\\",\\"position\\":\\"left\\",\\"order\\":16}],\\"categoryDisplay\\":\\"list\\",\\"leftFacets\\":{\\"collapsible\\":false,\\"defaultCollapsed\\":false,\\"firstLeftDefaultOpened\\":true},\\"filtersButtonMobile\\":{\\"position\\":\\"top\\",\\"offset\\":5}},\\"sorts\\":{\\"configs\\":[{\\"label\\":\\"Featured\\",\\"field\\":\\"relevance\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Best selling\\",\\"field\\":\\"product_wizzy-best-selling_sortOrder:float\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, A-Z\\",\\"field\\":\\"name\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Alphabetically, Z-A\\",\\"field\\":\\"name\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Price, low to high\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"asc\\"},{\\"label\\":\\"Price, high to low\\",\\"field\\":\\"sellingPrice\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Newest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"desc\\"},{\\"label\\":\\"Oldest First\\",\\"field\\":\\"product_published_at:datetime\\",\\"order\\":\\"asc\\"}],\\"addBestSellingAsSecondSort\\":false,\\"bestSellingCategoryHandle\\":\\"wizzy-best-selling\\"},\\"swatches\\":{\\"configs\\":[{\\"key\\":\\"product_Size\\"},{\\"key\\":\\"product_Pack Size\\"},{\\"key\\":\\"product_Weight\\"},{\\"key\\":\\"product_Capacity\\"}]},\\"pagination\\":{\\"type\\":\\"infinite_scroll\\",\\"moveToTopWidget\\":{\\"add\\":false}},\\"noProductsFound\\":{\\"showProducts\\":true,\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"productsCount\\":24,\\"categories\\":[\\"bestselling-items\\"]}}}},\\"view\\":{\\"domSelector\\":\\".wizzy-main-content\\",\\"noProductsFoundDOM\\":\\".wizzy-main-content\\",\\"templates\\":{\\"literals\\":{\\"emptyCategoryPageTitle\\":\\"We couldn\\'t find any Products for this Collection!\\",\\"emptySearchResultPageTitle\\":\\"Oops! We couldn’t fetch anything for\\",\\"emptySearchResultPageSubTitle\\":\\"Try another search, or explore some of our most-loved picks\\"},\\"summary\\":\\"#wizzy-search-summary\\",\\"wrapper\\":\\"#wizzy-search-wrapper\\",\\"results\\":\\"#wizzy-search-results\\",\\"product\\":\\"#wizzy-search-results-product\\",\\"emptyResults\\":\\"#wizzy-search-empty-results\\",\\"emptyCollectionResults\\":\\"#wizzy-collection-empty-results\\",\\"facets\\":{\\"common\\":\\"#wizzy-facet-block\\",\\"item\\":\\"#wizzy-facet-item-common\\",\\"rangeItem\\":\\"#wizzy-facet-range-item\\",\\"commonRangeAboveItem\\":\\"#wizzy-facet-range-above-item\\",\\"categoryItem\\":\\"#wizzy-facet-category-item\\",\\"selectedItem\\":\\"#wizzy-selected-facet-item-common\\",\\"selectedCommon\\":\\"#wizzy-selected-facets-block\\",\\"gridFilterCommon\\":\\"#wizzy-grid-facet-block\\"},\\"pagination\\":\\"#wizzy-search-pagination\\",\\"sort\\":\\"#wizzy-search-sort\\"}}},\\"common\\":{\\"isLazyInit\\":false,\\"isOnLoadDOMInit\\":true,\\"lazyDOMConfig\\":{\\"searchInputIdentifiers\\":[{\\"dom\\":\\".wz-for-desktop .wz-search-input, #search_mini_form .input-text\\",\\"type\\":\\"text\\"}],\\"contentDOMIdentifiers\\":[\\"#MainContent\\",\\".main-content\\"],\\"identifiersToClickOnSearch\\":[\\".search-modal__content .modal__close-button\\"],\\"identifiersToHideOnSearch\\":[]},\\"isOnCategoryPage\\":false,\\"isOnCategoryListing\\":false,\\"isOnProductViewPage\\":false,\\"hasToReplaceCollectionPages\\":false,\\"useCollectionHandleAsId\\":true,\\"executeSearchOn404\\":false,\\"categoryUrlKey\\":\\"\\",\\"currentProductId\\":\\"\\",\\"view\\":{\\"templating\\":{\\"mustache\\":{\\"delimiters\\":[\\"[[\\",\\"]]\\"]}},\\"templates\\":{\\"progress\\":\\"#wizzy-progress\\",\\"promotionBanner\\":\\"#wizzy-promotion-banner\\",\\"select\\":\\"#wizzy-common-select\\",\\"literals\\":{\\"sortBy\\":\\"Sort By\\"}}},\\"templateAttributes\\":[]},\\"autocomplete\\":{\\"enabled\\":true,\\"searchBar\\":{\\"hasAnimatedPlaceholders\\":true,\\"animatedPlaceholders\\":[\\"Search for Dog Food\\",\\"Search for Cat Food\\",\\"Search for Shampoos\\",\\"Search for Sweaters\\",\\"Search for Dog Treats\\"]},\\"configs\\":{\\"general\\":{\\"openCategoryPage\\":true},\\"defaultBehaviour\\":{\\"suggestions\\":{\\"enabled\\":true,\\"displayRecent\\":true,\\"displayTrending\\":false,\\"defaultPool\\":[{\\"value\\":\\"Ice Cream\\",\\"valueHighlighted\\":\\"Ice Cream\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Wet Food\\",\\"valueHighlighted\\":\\"Dog Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Wet Food\\",\\"valueHighlighted\\":\\"Cat Wet Food\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Raincoats\\",\\"valueHighlighted\\":\\"Raincoats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Bone Broth\\",\\"valueHighlighted\\":\\"Bone Broth\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Treats\\",\\"valueHighlighted\\":\\"Cat Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Treats\\",\\"valueHighlighted\\":\\"Dog Treats\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Dog Bowls\\",\\"valueHighlighted\\":\\"Dog Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"},{\\"value\\":\\"Cat Bowls\\",\\"valueHighlighted\\":\\"Cat Bowls\\",\\"filters\\":[],\\"payload\\":[],\\"section\\":\\"categories\\"}]},\\"topProducts\\":{\\"enabled\\":false,\\"displayRecent\\":\\"false\\",\\"displayTrending\\":\\"false\\",\\"defaultPool\\":{\\"method\\":\\"filters\\",\\"expiry\\":\\"session\\",\\"data\\":{\\"categories\\":[\\"bestselling-items\\"],\\"productsCount\\":6}}}}},\\"menu\\":{\\"suggestionsCount\\":6,\\"alignment\\":\\"left\\",\\"noResultsBehaviour\\":\\"hide_menu\\",\\"noResultsText\\":\\"No results found.\\",\\"sections\\":[\\"categories\\"],\\"firstSection\\":\\"categories\\",\\"categories\\":{\\"title\\":\\"Trending at HPC\\"},\\"others\\":{\\"title\\":\\"Trending Searches\\"},\\"brands\\":{\\"title\\":\\"Brands\\"},\\"view\\":{\\"menu\\":\\".wizzy-autocomplete-wrapper\\",\\"selectable\\":\\"selectable\\",\\"searchterm\\":\\"searchterm\\",\\"position\\":\\"left\\",\\"text-wrapper\\":\\".autocomplete-text-wrapper\\",\\"wrapper\\":\\".wizzy-body-end-wrapper\\",\\"topProductsBlock\\":\\".wizzy-autocomplete-top-products\\",\\"suggestionLink\\":\\".autocomplete-link\\",\\"suggestionLabel\\":\\".wizzy-autocomplete-label\\",\\"templates\\":{\\"wrapper\\":\\"#wizzy-autocomplete-wrapper\\",\\"suggestions\\":\\"#wizzy-autocomplete-suggestions\\",\\"products\\":\\"#wizzy-autocomplete-topproducts\\"}}},\\"topProducts\\":{\\"suggestTopProduts\\":true,\\"count\\":4,\\"title\\":\\"Top Products\\"},\\"pages\\":{\\"title\\":\\"Pages\\"},\\"recentSearches\\":{\\"title\\":\\"Recent Search\\"},\\"trendingSearches\\":{\\"title\\":\\"Trending Searches\\"}},\\"pageStore\\":[],\\"store\\":{\\"currency\\":{\\"code\\":\\"USD\\",\\"symbol\\":\\"\$\\"}},\\"analytics\\":{\\"enabled\\":true,\\"generateEvents\\":true,\\"configs\\":{\\"general\\":[]},\\"endpoints\\":{\\"clicks\\":\\"https://shopify-app.wizzy.ai/api/events/track\\",\\"sessions\\":\\"\\",\\"views\\":\\"\\",\\"conversions\\":\\"https://shopify-app.wizzy.ai/api/events/track\\"}},\\"filters\\":{\\"configs\\":{\\"keepOpenedInMobileAfterApply\\":false,\\"displayAsDrawer\\":true,\\"drawerPosition\\":\\"right\\",\\"layout\\":\\"v2\\",\\"vals\\":{\\"product_Weight\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"60 g\\",\\"70 g\\",\\"100 g\\",\\"105 g\\",\\"150 g\\",\\"200 g\\",\\"250 g\\",\\"270 g\\",\\"300 g\\",\\"320 g\\",\\"340 g\\",\\"370 g\\",\\"400 g\\",\\"420 g\\",\\"450 g\\",\\"480 g\\",\\"500 g\\",\\"525 g\\",\\"800 g\\",\\"850 g\\",\\"1 kg\\",\\"1.1 kg\\",\\"1.2 kg\\",\\"1.5 kg\\",\\"1.8 kg\\",\\"2 kg\\",\\"2.1 kg\\",\\"2.5 kg\\",\\"2.8 kg\\",\\"3 kg\\",\\"3.5 kg\\",\\"4 kg\\",\\"4.3 kg\\",\\"4.5 kg\\",\\"5 kg\\",\\"5.4 kg\\",\\"5.5 kg\\",\\"5.6 kg\\",\\"6 kg\\",\\"6.5 kg\\",\\"6.8 kg\\",\\"7 kg\\",\\"7.5 kg\\",\\"8 kg\\",\\"8.6 kg\\",\\"9.7 kg\\",\\"10 kg\\",\\"11 kg\\",\\"11.4 kg\\",\\"12 kg\\",\\"12.2 kg\\",\\"14 kg\\",\\"14.5 kg\\",\\"15 kg\\",\\"17 kg\\",\\"17.2 kg\\",\\"18 kg\\",\\"20 kg\\",\\"12 + 3 kg\\"]},\\"product_Size\\":{\\"valsOrder\\":\\"custom\\",\\"customVals\\":[\\"XXS\\",\\"XS\\",\\"XS/S\\",\\"S\\",\\"S/M\\",\\"M\\",\\"M/L\\",\\"L\\",\\"L/XL\\",\\"XL\\",\\"XXL\\",\\"3XL\\",\\"4XL\\",\\"5XL\\",\\"6XL\\",\\"3.5 cm\\",\\"4 cm\\",\\"4.0 cm\\",\\"4.5 cm\\",\\"5 cm\\",\\"5.7 cm\\",\\"6 cm\\",\\"6.4 cm\\",\\"7 cm\\",\\"7.5 cm\\",\\"8 cm\\",\\"10 cm\\",\\"12 cm\\",\\"15 cm\\",\\"23 cm\\",\\"24 cm\\",\\"26 cm\\",\\"28 cm\\",\\"30 cm\\",\\"37 cm\\",\\"47 cm\\",\\"120 cm\\",\\"160 cm\\",\\"16x24 cm\\",\\"18x24 cm\\",\\"45x60 cm\\",\\"60x60 cm\\",\\"90x60 cm\\",\\"2.5 Feet\\",\\"3.5 Feet\\",\\"21 Inches\\",\\"28 Inches\\",\\"32 Inches\\",\\"40 Inches\\",\\"48 Inches\\",\\"31 x 24 inches\\",\\"39 x 31 inches\\",\\"1.40m X 1.45m\\",\\"1.45m X 1.60m\\",\\"107 X 72 X 79 cm\\",\\"10L\\",\\"118 X 77 X 84 cm\\",\\"12 X 12 X 21 inches\\",\\"17 x 12 x 5 inches\\",\\"19 X 10 X 11 inches\\",\\"20 x 14 x 5 inches\\",\\"31 x 22 x 24 in\\",\\"37 x 24 x 27 in\\",\\"43 x 28 x 31 in\\",\\"46 x 30 x 34 in\\",\\"5L\\",\\"76 X 48 X 53 cm\\",\\"91 X 57 X 62 cm\\",\\"L-75g\\",\\"L-90g\\",\\"L/XXL\\",\\"M-55g\\",\\"M-60g\\",\\"Pack Of 1\\",\\"Pack Of 2\\",\\"Pack Of 3\\",\\"Pack Of 4\\",\\"Pack Of 5\\",\\"Pack Of 12\\",\\"Pack Of 14\\",\\"Pack Of 24\\",\\"Pack Of 28\\",\\"Pack Of 42\\",\\"Pack Of 48\\",\\"Pack Of 56\\",\\"Pack Of 96\\",\\"Pack Of 98\\",\\"S-25g\\",\\"XL-110g\\",\\"XL/XXL\\"]}}},\\"view\\":{\\"templates\\":{\\"literals\\":{\\"gridMoreButton\\":\\"More +\\",\\"gridLessButton\\":\\"Less -\\"}}}},\\"gridFilters\\":{\\"enabled\\":true,\\"filters\\":[{\\"key\\":\\"product_veg_non_veg_custom\\",\\"question\\":\\"Do you want Veg items or Non-Veg items?\\",\\"after\\":{\\"web\\":8,\\"mobile\\":8}},{\\"key\\":\\"brands\\",\\"question\\":\\"Pick your Favourite Brand:\\",\\"after\\":{\\"web\\":16,\\"mobile\\":16}},{\\"key\\":\\"product_shop_by_custom\\",\\"question\\":\\"You want products for Dog or Cat?\\",\\"after\\":{\\"web\\":24,\\"mobile\\":24}},{\\"key\\":\\"product_life_stage_custom\\",\\"question\\":\\"How old is your pet?\\",\\"after\\":{\\"web\\":32,\\"mobile\\":32}},{\\"key\\":\\"product_product_type\\",\\"question\\":\\"Filter by Product Type:\\",\\"after\\":{\\"web\\":40,\\"mobile\\":40}},{\\"key\\":\\"product_colour_custom\\",\\"question\\":\\"Refine by Color:\\",\\"after\\":{\\"web\\":48,\\"mobile\\":48}},{\\"key\\":\\"product_print_pattern_custom\\",\\"question\\":\\"Filter by: Print & Pattern\\",\\"after\\":{\\"web\\":56,\\"mobile\\":56}},{\\"key\\":\\"product_sub_category_custom\\",\\"question\\":\\"Refine by Sub Category:\\",\\"after\\":{\\"web\\":64,\\"mobile\\":64}}],\\"configs\\":{\\"maxVisibleItems\\":{\\"desktop\\":10,\\"mobile\\":10}}}}');
            return defaultConfig.gridFilters;
        }

        var wizzyConfigSetFunc = function() {
            if (window.foundWizzyConfig === false) {
                try {
                    window.foundWizzyConfig = true;
                    wConfig = JSON.parse(wConfig);

                    window.wizzyConfig.analytics = wConfig.analytics;
                    window.wizzyConfig.autocomplete = wConfig.autocomplete;
                    window.wizzyConfig.common = wConfig.common;
                    window.wizzyConfig.credentials = wConfig.credentials;
                    window.wizzyConfig.search = wConfig.search;
                    window.wizzyConfig.filters = wConfig.filters;
                    window.wizzyConfig.gridFilters = wConfig.gridFilters;

                    
                    
                    if(typeof wConfig.endpoints !== "undefined") {
                        window.wizzyConfig.endpoints = wConfig.endpoints
                    }
                    
                    
                 
                    setWizzyThemeSettings();

                    

                    window.wizzyConfigUpdated = true;
                }
                catch(e) {

                }
            }
        };

       wizzyConfigSetFunc();
        var updateWizzyConfigInterval = null;

        function updateWizzyConfig() {
            updateWizzyConfigInterval = setInterval(updateWizzyConfigFun, 10);
        }

        function updateWizzyConfigFun() {
            if (window.wizzyConfigUpdated) {
                clearInterval(updateWizzyConfigInterval);
                if (typeof window.onWizzyConfigUpdated === "function" && window.onWizzyConfigUpdatedCalled  === false) {
                    window.onWizzyConfigUpdatedCalled = true;
                    window.onWizzyConfigUpdated();
                }
            }
        }

    
</script>



    

    <script src="https://cdn.shopify.com/extensions/019c8a1c-f3a6-79b7-8d24-be3ae439095c/wizzy-search-filters-2-56/assets/wizzyThemeDefault.js" defer=""></script>



    



    <script src="https://cdn.shopify.com/extensions/019c8a1c-f3a6-79b7-8d24-be3ae439095c/wizzy-search-filters-2-56/assets/wizzyCommon.min.js" defer=""></script>








    




<!-- BEGIN app snippet: wizzy_shop_currency --><script type="text/javascript">
    if (typeof wizzyConfig !== "undefined") {
        wizzyConfig.store.currency.code = Shopify.currency.active;
        wizzyConfig.store.currency.symbol = "₹";
    }
</script><!-- END app snippet -->



<!-- Wizzy Code Ends -->


</div><div id="shopify-block-ANWk3VXE0N3BIWEMvV__11349500561483629931" class="shopify-block shopify-app-block"><script id="ReStock-config">
  var _ReStockConfig = window._ReStockConfig || {};

  _ReStockConfig.templateName = "index";
  _ReStockConfig.isB2BCustomer = null;
  _ReStockConfig.currentLocationId = null;_ReStockConfig.marketHandle = "in";
  _ReStockConfig.marketId = 811565118;let metafieldConfigData = null;metafieldConfigData = {"ask_for_gdpr_consent_enabled":false,"not_selectable_variants_enabled":false,"pre_order_products_enabled":false,"ui_style":{"notify_me_styles":[{"wrapper":null,"page":"LANDING_PAGES","inline_display_mode":"NOT_DISPLAYED","show_floating_button":false,"inject_in_parent_of_wrapper":false,"inject_to_all_wrappers":false,"handle_rerenders":true,"prepend_to_wrapper":false,"custom_styles":null,"product_card_selector":null,"style_mode":"SMART"},{"wrapper":null,"page":"COLLECTION_PAGE","inline_display_mode":"BUTTON","show_floating_button":false,"inject_in_parent_of_wrapper":false,"inject_to_all_wrappers":false,"handle_rerenders":true,"prepend_to_wrapper":false,"custom_styles":{},"product_card_selector":null,"style_mode":"SMART"}],"product_page_notify_me_style":{"wrapper":[".pdp-cart",".pdp-cart-row",".pdp-form"],"support_wrapper":null,"css_selector_from_theme":null,"inline_display_mode":"BUTTON","show_floating_button":false,"hide_buy_it_now_button":true,"inject_in_parent_of_wrapper":false,"inject_to_all_wrappers":false,"handle_rerenders":true,"prepend_to_wrapper":false,"css_selector":"div.pdp-cart>button[type='submit'].pdp-add-cart.product-form__submit.button.button--full-width.button--primary.bold_hidden","css_selector_by_support":"","custom_styles":{"color":"","showIcon":false,"iconColor":"","borderSize":"","borderColor":"","borderRadius":"","backgroundColor":""},"custom_variant_listener":{"element":null,"property":null,"is_dataset_property":false},"use_add_to_cart_button_selector":false,"style_mode":"SMART"},"subscription_form_style":{"custom_styles":null,"style_mode":"SMART","name_field_is_visible":false,"name_field_is_required":false,"email_field_is_required":false,"phone_field_is_required":false,"whatsapp_field_is_required":false,"quantity_field_is_visible":false,"quantity_max_value":10},"button_classes":["pdp-add-cart","product-form__submit","button","button--full-width","button--primary","bold_hidden"],"global_raw_css":"","product_page_raw_css":"","after_subscribe_message_styles":{"toastColor":"202223","toastBackgroundColor":"d9dfea"}},"ui_contents":[{"notify_me_contents":[{"page":"COLLECTION_PAGE","button_text":"Notify Me","not_selectable_variants_button_text":"Out of stock? Click here"},{"page":"LANDING_PAGES","button_text":"Notify Me","not_selectable_variants_button_text":"Out of stock? Click here"},{"page":"PRODUCT_PAGE","button_text":"Notify","not_selectable_variants_button_text":"Out of stock? Click here"}],"subscription_form_content":{"form_title":"Notify me via:","email_input_placeholder":"Email Address ...","email_input_below_text":"Don’t worry! We hate spam as much as you do.","email_label":"Email","full_name_label":"Name","full_name_placeholder":"Full name ...","push_label":"Push notification","sms_label":"Sms","sms_input_placeholder":"1234567890","whatsapp_label":"Whatsapp","whatsapp_input_placeholder":"Whatsapp Number ...","empty_name_error_message":"Name is required.","name_length_error_message":"Name is too long.","invalid_email_error_message":"Your email address is not valid.","empty_email_error_message":"Email is required.","invalid_phone_number_error_message":"Your phone number is not valid.","empty_phone_number_error_message":"Phone number is required.","no_channels_selected_error_message":"You need to subscribe to one of the channels.","button_text":"Notify Me When Available","add_to_contacts_checkbox_text":"Notify me about other news or offers too","privacy_policy_text":"I have read and agree to the {{privacy_policy_url_text}}.","privacy_policy_url_text":"privacy policy","privacy_policy_url":"","privacy_policy_error_message":"You must accept our privacy policy","after_subscribe_message_text":"We will notify you when the item is available","already_subscribed_message_text":"You already have subscribed for this item","push_is_not_allowed_message_text":"You didn\\\\'t allow this site to send you push notifications. To receive back-in-stock notification from this shop.","style_mode":"SMART","quantity_label":"Quantity"},"language":"en"}],"default_language":"en","shop_id":19027,"app_enabled":true,"base_url":"https://api.notify-me.app","excluded_from_back_in_stock_variants":[],"included_in_back_in_stock_variants":[],"has_contact_integration":false,"ask_for_contact_integration_is_hidden":false,"privacy_policy_is_hidden":true,"disable_branding_permission":true,"is_email_hidden":false,"is_sms_hidden":false,"is_push_hidden":true,"is_whatsapp_hidden":true,"collection_page_show_button_when_any_variant_is_out_of_stock":false,"home_page_show_button_when_any_variant_is_out_of_stock":false,"subscription_limit_reached":false,"is_back_in_stock_active":true,"back_in_stock_product_selection_mode":"ALL","low_stock":{"excluded_variants":[],"is_service_active":false,"widget_settings":{"show_mode":"ALL","inventory_threshold":1},"product_page":{"is_elements_shown":false,"ui_contents":{"en":{"description":"Only {{remaining_quantity}} items left in stock!"}},"style_mode":"SMART","widget":{"custom_styles":{"show_icon":true,"icon_color":"EE442E","text_color":"EE442E"},"wrapper_by_support":null,"inject_to_all_wrappers":false},"inline_button_placements":[]},"collection_page":{"is_elements_shown":false,"ui_contents":{"en":{"description":"Only {{remaining_quantity}} items left in stock!"}},"style_mode":"SMART","widget":{"custom_styles":{"show_icon":true,"icon_color":"EE442E","text_color":"EE442E"},"wrapper_by_support":null,"inject_to_all_wrappers":false},"inline_button_placements":[]},"landing_page":{"is_elements_shown":false,"ui_contents":{"en":{"description":"Only {{remaining_quantity}} items left in stock!"}},"style_mode":"SMART","widget":{"custom_styles":{"show_icon":true,"icon_color":"EE442E","text_color":"EE442E"},"wrapper_by_support":null,"inject_to_all_wrappers":false},"inline_button_placements":[]}},"is_suspended":false,"default_country_code":null};let metafieldPreOrderData = null;metafieldPreOrderData = {"product_page":{"ui_styles":{"badge":{"custom_styles":{"text_color":"000","border_radius":10,"background_color":"e4e5e7"},"is_hidden":false},"button":{"custom_styles":null,"is_visible":true},"description":{"is_hidden":false},"hide_buy_it_now_button":true,"is_active":false,"price":{"custom_styles":null,"format":"{symbol}{price}","is_hidden":false},"replace_with_add_to_cart_button":true,"selling_plan_selector":{"custom_styles":{"badgeTextColor":"000000","cardTitleColor":"202223","cardBorderColor":"e4e5e7","cardBorderRadius":"8","badgeBorderRadius":"6","cardBackgroundColor":"ffffff","badgeBackgroundColor":"e4e5e7","cardDescriptionColor":"6d7175"},"is_active":false,"custom_css":""},"style_mode":"SMART"},"ui_contents":{"en":{"badge_text":"Pre-order","widget_description":"Product will be available soon!","btn_text":"Pre-order now","availability_date_label":"Expected availability","soon_available_text":"Coming soon","billing_full_payment_text":"Full payment at checkout","billing_due_now_label":"Due now","billing_due_later_label":"Due later on","selling_plan_full_payment_title":"Full payment","selling_plan_partial_payment_title":"Reserve now, pay later","selling_plan_selector_save_label":"Save"}},"elements_selectors":{"button":{"css_selector":"div.pdp-cart>button[type='submit'].pdp-add-cart.product-form__submit.button.button--full-width.button--primary.bold_hidden","css_selector_by_support":null,"css_selector_from_theme":null},"price":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"description":{"wrapper_by_support":null},"selling_plan_selector":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"inject_to_all_wrappers":false}},"collection_page":{"ui_styles":{"is_active":false,"button":{"custom_styles":null,"is_visible":true},"badge":{"custom_styles":{"text_color":"000","border_radius":10,"background_color":"e4e5e7"},"is_visible":false,"position":"TOP_RIGHT"},"style_mode":"SMART"},"ui_contents":{"en":{"btn_text":"Pre-order now","badge_text":"Pre-order"}},"elements_selectors":{"button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"badge_parent":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"price":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null,"format":"{symbol}{price}","is_hidden":false},"quick_view_button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"quick_view_section":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"quick_view_section_add_to_cart_button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"featured_section":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"inject_to_all_wrappers":false},"enable_variant_listener_on_cards":false},"landing_page":{"ui_styles":{"is_active":false,"button":{"custom_styles":null,"is_visible":true},"badge":{"custom_styles":{"text_color":"000","border_radius":10,"background_color":"e4e5e7"},"is_visible":false,"position":"TOP_RIGHT"},"style_mode":"SMART","featured_product_is_active":false},"ui_contents":{"en":{"btn_text":"Pre-order now","badge_text":"Pre-order"}},"elements_selectors":{"button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"badge_parent":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"price":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null,"format":"{symbol}{price}","is_hidden":false},"quick_view_button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"quick_view_section":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"quick_view_section_add_to_cart_button":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"featured_section":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"inject_to_all_wrappers":false},"enable_variant_listener_on_cards":false},"limit_reached":false,"variant_ids":[],"is_selling_plan_removed_by_support":false,"selling_plans_settings":{},"selling_plans_billing_settings":{},"selling_plan_id_to_market_ids":{},"selling_plan_id_to_variant_ids":{},"is_service_active":true,"override_cart_requests":true,"excluded_catalogs_products":[],"excluded_catalogs_collections":[],"excluded_company_locations":[],"description_availability_config":{},"mixed_cart_alert":{"show_mixed_cart_alert":false,"is_active":false,"ui_styles":{"show_icon":true,"show_title":true,"show_body":true,"style_mode":"SMART","custom_css":"","custom_styles":{"color":"1A1A1A","iconColor":"616161","borderColor":"F1F1F1","borderRadius":8,"backgroundColor":"F1F1F1"}},"elements_selectors":{"cart_page":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null},"cart_drawer":{"css_selector":null,"css_selector_by_support":null,"css_selector_from_theme":null}},"ui_contents":{"en":{"title":"Shipping Notice","body":"Your order contains items with different delivery dates."}}}};let metafieldWishlistData = undefined;metafieldWishlistData = {"is_service_active":false,"wishlist_buttons":{"product_page":{"is_visible":true,"style_mode":"SMART","wrapper_by_support":null,"custom_styles":null,"inject_to_all_wrappers":false,"icon":"heart"}},"limit_reached":false,"ui_contents":{"en":{"id":14726,"add_to_wishlist_button_label":"Add to wishlist","remove_from_wishlist_button_label":"It’s in wishlist","list_access_button_label":"Wishlist","list_title":"Wishlist","list_add_all_to_cart_button_label":"Add all to cart","product_card_add_to_cart_button_label":"Add to cart","product_card_out_of_stock_button_label":"Out of stock","empty_list_description":"You didn't like any products yet!","empty_list_explore_button_label":"Explore store","add_to_cart_toast_message":"Added to your cart","login_modal_button_label":"Login","login_modal_description":"Log in to your account to add products to your wishlist and view your previously saved items.","login_modal_title":"Login required"}},"access_button":{"custom_styles":null,"icon":"heart","position":"bottom-left"},"drawer":{"custom_styles":null,"position":"left"},"add_to_cart_message":{"custom_styles":null,"position":"bottom-right"}};let metafieldFlagsData = null;metafieldFlagsData = {};_ReStockConfig._metafields = {
    sdkConfig: metafieldConfigData,
    preOrderConfig: metafieldPreOrderData,
    wishlistConfig: metafieldWishlistData,
    featureFlags: metafieldFlagsData
  };
</script>

<script src="https://cdn.shopify.com/extensions/019f18c1-e0b2-709e-b6c5-01084ffe9397/bestpush-93/assets/restock-sdk-loader.js?v=1782826771" defer=""></script>

<style>
  #nm-wishlist-page-root {
    min-height: 60vh;
  }

  body:has(#nm-wishlist-page-root) .main-page-title,
  body:has(#nm-wishlist-page-root) .page-title {
    display: none !important;
  }
</style>


</div><script src="https://cdn.shopify.com/storefront/standard-actions.js" type="module" data-source-attribution="shopify.standard_actions"></script>` }} />
  );
}

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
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
    const headerEl = document.getElementById('extracted-header');
    if(headerEl) {
      headerEl.addEventListener('click', handleClick);
      return () => headerEl.removeEventListener('click', handleClick);
    }
  }, [navigate]);

  return (
    <div id="extracted-header" dangerouslySetInnerHTML={{ __html: `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WMXJB7X" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript><style>
  body.popupoverflow {
    overflow: hidden;
}
#popupmodal {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
z-index:99999; 
  display:none;
}
  div#popupmodal.overlaypop {
    /*transform: translateY(0);*/
  
    display:block;
}
.overlaypop:target {
  visibility: visible;
  opacity: 1;
}
.outeroverlayactive {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.7);
    z-index: 1040;
    transition: opacity 500ms;
    opacity: 1;
    display: block !important;
}
.popup {
 margin: 10% auto;
    padding: 24px;
    background: #fff;
    border-radius: 5px;
    width: 60%;
    position: relative;
    max-width: 740px;
}
.pop-flex  .prodimg {
    font-size: 0;
}
.poptophead p {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
  color:#121212;
}
  
  .pop-flex .swiper-wrapper {
    gap: 0;
    align-items: flex-start;
    transition-property: transform,height;

}
 /* .pop-flex .swiper-slide {
    flex-grow: 1;
}*/
.poptophead {
    text-align: center;
}
#popupmodal .popup h3 {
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
#popupmodal .popup .popclose {
display:none;
}

.popup .popclose:hover {
  color: #f94;
}

#popupmodal .prodimg img {
    width: 100%;
}
.pop-flex {

    margin-top: 24px;
}
.pop-flex .swiper-slide {
width: calc(25% - 12px);
    max-width: calc(25% - 12px);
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
  .pop-flex .swiper-button-next {
    right: 10px !important;
    width: 35px!important;
    height: 35px!important;
    background: #fff;
    box-shadow: 0 0 6px 3px rgb(0 0 0 / 5%);
    border-radius: 50%;
    outline: 0;
    margin-top: -26px;
}

  .pop-flex .swiper-button-prev {
    left: 10px !important;
    width: 35px!important;
    height: 35px!important;
    background: #fff;
    box-shadow: 0 0 6px 3px rgb(0 0 0 / 5%);
    border-radius: 50%;
    outline: 0;
    margin-top: -26px;
}
  .pop-flex .swiper-button-next:after, .pop-flex .swiper-button-prev:after {
    color: #151515 !important;
    font-size: 18px!important;
}
  .popthanks {
    display: flex;
    justify-content: center;
    margin-top: 25px;
}
  .popthanks button {
    background: #151515;
    border: unset;
    padding: 6px 18px 6px 18px;
    font-size: 12px;
    font-weight: normal;
    line-height: 1.3;
    border-radius: 4px;
    color: #fff;
    cursor: pointer;
    width:120px;
}

@media (max-width:1150px){


#popupmodal .popup {
    margin: 30% auto;
    width: 100%;

}

}
@media (max-width:767px){
#popupmodal {
    transform: translateY(100%);
    transition: transform ease-out 0.5s;
  display:unset;
}
  div#popupmodal.overlaypop {
    transform: translateY(0);
    display:unset;
}
#popupmodal .poptophead {
    padding: 0 16px;
    text-align: left;
    display: flex;
    justify-content: space-between;
}
#popupmodal .popup .popclose {
    font-size: 14px;
    text-decoration: none;
    color: #333;
    cursor: pointer;
    display:block;
font-weight:600;
}
.poptophead p {
    font-size: 18px;
}
  .popthanks {
    display: none;
}
#popupmodal .popup {
margin: 0;
    padding: 16px 0;
    background: #fff;
    border-radius: 0px;
    width: 100%;
    position: fixed;
    max-width: 100%;
    bottom: 0;

}
  .pop-flex {
    margin-top: 18px;
    margin-bottom: 15px;
}
  .pop-flex .swiper-wrapper {
    gap: 0;
}
  .popclose img {
    width: 10px;
    margin-left: 5px;
}
.pop-flex .swiper-slide {
    width: 45%;
    max-width: 40%;
    flex-grow: 1;
    flex-shrink: 0;
    padding: 6px;
}
.pop-flex .swiper-slide:first-child {
    padding-left: 12px;
}
.pop-flex .swiper-button-next{display:none;}
  .pop-flex .swiper-button-prev{
    display:none;
  }
}
</style><div id="popupmodal">
  <div class="popup">
    <!--button class="popclose">×</button-->
    <div class="poptophead">

      <p>Your Pet Will Love These</p>
      <div class="popclose">   <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.08076 9.08076C8.57308 9.58844 8.57308 10.4116 9.08076 10.9192L17.3539 19.1924C17.8616 19.7001 18.6847 19.7001 19.1924 19.1924C19.7001 18.6847 19.7001 17.8616 19.1924 17.3539L11.8385 10L19.1924 2.64609C19.7001 2.13841 19.7001 1.31529 19.1924 0.807612C18.6847 0.299931 17.8616 0.299931 17.3539 0.807612L9.08076 9.08076ZM11 8.7H10V11.3H11V8.7Z" fill="#101010"></path>
      <path d="M10.9192 10.9192C11.4269 10.4116 11.4269 9.58844 10.9192 9.08076L2.64609 0.807612C2.13841 0.299931 1.31529 0.299931 0.807612 0.807612C0.299931 1.31529 0.299931 2.13841 0.807612 2.64609L8.16152 10L0.807612 17.3539C0.299931 17.8616 0.299931 18.6847 0.807612 19.1924C1.31529 19.7001 2.13841 19.7001 2.64609 19.1924L10.9192 10.9192ZM9 11.3H10V8.7H9V11.3Z" fill="#101010"></path>
      </svg> Close</div>
    </div>
    <div class="pop-flex" id="cartpopinner">


    </div>

    <div class="popthanks">
      <button id="popthnks">No Thanks</button>
    </div>
  </div>
</div><div class="outeroverlay"></div><a class="skip-to-content-link button visually-hidden" href="#MainContent">
      Skip to content
    </a><script src="//headsupfortails.com/cdn/shop/t/937/assets/cart.js?v=139477242803364443451782735767" defer="defer"></script><style>
  .drawer {
    visibility: hidden;
  }
  .cartShipmentCount{
    background-color: #FFF1EB;
    display: flex;
    border-radius: 12px;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.3px !important;
    font-weight: 500;
    border-left: 4px solid #B54708;
    padding: 12px 16px;
    border-radius: 6px;
    color: #1A1A1A;
    display:none;
    margin-bottom:16px;
  }
</style><link href="//headsupfortails.com/cdn/shop/t/937/assets/discount_cartdrawer.css?v=22877844805379051121782735767" rel="stylesheet" type="text/css" media="all"><style>
  #CartDrawer-CartErrors{ display:none !important;}
  cart-drawer-items.is-empty{
    display:none !important;
  }
  .sdp_cartTopSaving{
    display: inline-flex;
    width: 100%;
    margin-left: 0;
    background-color: red;
    margin-top: 0px;
    margin-bottom: 0px;
    position: relative;
    text-align: center;
    background: #008B44;
    padding: 8px 16px;
    color: #fff;
    font-size: 12px;
    font-weight: 400;
    justify-content: center;
    align-items: center;
    gap: 6px;
    line-height: normal;
  }
  #CartDrawer .drawer__heading{
    margin-left:52px;
    font-weight:500;
  }
  #CartDrawer .drawer__heading span{ font-weight:300;}
  cart-drawer-items{ bottom:0px !important;padding-top:0px !important;}
  .sdp_cartGrText{ color:#0EA075 !important;}
   cart-drawer-items{
   background-color:#fff !important;
    padding-left:16px !important;
    padding-right:16px !important;
    padding-top:16px;
  }
.sdp_cartListItem{
    display: flex;
    box-sizing: border-box;
    flex-wrap: wrap;
    margin-bottom: 16px;
    border-radius: 12px;
    border: 1px solid #E7E7E7;
    background: #FFF;
}  
.sdp_cartListItem.freecart_sample {
    border-color: #8F2182;
}
.free_sample_topdiv {
    position: absolute;
    border-radius: 12px 0 0 0;
    background: #8F2182;
    color: #FFF;
    text-align: center;
    font-family: Rubik;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 124.9%;
    padding: 4px 20px;
}
  .sdp_cartListItemImg{ 
    width:32%;
    padding:12px 8px 0px 8px;
  }
  .sdp_cartListItemImg img{ width:100%; height:auto;border-radius:8px;}
  .sdp_cartListItemInfo{ 
    width:68%;
    padding:12px 8px 12px 0;
    display:flex;
    gap:6px;
  }
.sdp_cartListItemInfoLeft {
    width: calc(86% - 3px);
}
.sdp_cartListItemInfoRight {
    width: calc(14% - 3px);
    font-size:0;
}
  .sdp_cartListItemQty, .sdp_cartListItemPrice{
    width:auto;
  }
  .sdp_cartListItemPrice{
    font-size: 13px;
    font-weight: 500;
    color:#151515;
        margin-top: 8px;
        line-height:1.2;
  }
  .sdp_cartItemDiscount{
color: #008B44;
    font-size: 12px;
    font-weight: 600;
  }
  .sdp_cartItemCMP{
   color:#A2A2A2;
    text-decoration: line-through;
    font-weight:400;
  }

  .cart_ex_delivery {
    display: flex;
    flex-wrap: wrap;
    gap: 3px;
    margin-top:6px;
}
  .cart_ex_delivery p {
    color: #747474;
    font-family: Rubik;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    display: inline-flex;
    gap: 4px;
    margin:0;
    width:100%;
        align-items: center;
}


  .cart-drawer .sdp_cartListItemFooter .quantity {
background-color: #fff;
    border: 1px solid #EAC69E;
    border-radius: 14px;
    min-height: 30px !important;
    overflow:hidden;
    width:112px !important;
}
  .cart-drawer .sdp_cartListItemFooter .quantity__button{
    color:#151515 !important;
    width:40px !important;
  }
    .cart_item_top_list {
    line-height: 0;
}
  p.cart_vendour {
    color: #FF6D1F;
    font-family: Rubik;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin: 0;
    margin-bottom:2px;
}
  .sdp_cartItemName{
      display: inline-block;
    padding-top: 0;
    color: #0F0F0F;
    font-family: Rubik;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
       width: 98%;
    margin-bottom: 4px;
  }
  .sdp_cartListItemInfo dl{
color: #747474;
font-family: Rubik;
font-size: 10px;
font-style: normal;
font-weight: 400;
line-height: normal;
 }

  /* wallet */
  .car_wal_top {
    display: flex;
    gap: 10px;
    justify-content: space-between;
}
.car_wal_top p {
    margin: 0;
    color: #151515;
font-size: 16px;
font-style: normal;
font-weight: 500;
line-height: 130%; /* 16.9px */

}
.car_wal_btm p {
    color: #151515;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
}

.car_wal_btm {
    display: flex;
    border-radius: 14px;
    border: 0.5px solid #D5A37A;
    background: #FFF;
    padding-left: 16px;
    justify-content: space-between;
    padding-right: 4px;
    padding-top: 4px;
    padding-bottom: 4px;
    margin-top: 16px;
    gap: 12px;
}
.car_wal_btm #crt_wal_copy, .car_wal_btm #crt_wal_copy1 {
    border-radius: 8px;
    color: #FFF;
    font-size: 13px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%;
    background: #FF6D1F;
    border: unset;
    padding: 12px 16px;
    cursor: pointer;
        box-shadow: 0 4px 12px 0 rgba(255, 109, 31, 0.42);
}
  .crt_wallet {
    margin-bottom: 12px;
}
  p.code_checkout {
    font-size: 13px;
    margin: 0;
    margin-left: 10px;
    margin-top: 3px;
    display:none;
}
  /* Endwallet */
  .sdp_cartListItemInfo dl{ margin:0px; }
  .sdp_cartListItemInfo svg{ color:#EAC69E; }

  .sdp_cartSummaryBox{ margin-bottom:22px;}
  .sdp_cartSummaryBox h3{
    olor: #151515;
    font-family: Rubik;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    margin-bottom: 16px;
    margin-top: 0px !important;
    display: inline-block;
  }
  .sdp_cartSummaryBox ul{
    border: 1px solid #E7E7E7;
    padding: 0;
    margin: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    box-sizing: border-box;
    background-color: #fff;
    border-radius: 12px;
    padding: 16px;
  }
  .sdp_cartSummaryBox ul li{ width:100%;display:flex;}
  .sdp_cartSummaryBox ul li span{
    width:50%;
    color: #151515;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
  }
  .sdp_cartSummaryBox ul li span:last-child{ font-weight:500;text-align:right;}
  .sdp_cartToPay{
    border-top: 1px dashed #D5A37A;
    padding-top: 12px;
  }
  /* new css shipping */
  .sdp_cartShipping{
      flex-wrap:wrap;
  }
  .sdp_cartShipping span.sdp_csh_right{ text-align:right;}
  .sdp_cartShipping p{
    margin: 0px;
    display: inline-block;
    width: 100%;
    color: green;
    font-size: 13px;
    margin-top: 0px;
  }
  /* new css ends */

  .sdp_cartShipping i{
    color: #9B9B9B;
    font-family: Rubik;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    text-decoration: line-through;
    margin-right: 4px;
  }

  .sdp_cartTotalSavingBox{
    margin: 0px;
    border-radius: 0px 0px 14px 14px;
    background: var(--savings, linear-gradient(270deg, #38EF7D -17.64%, #20C178 30.33%, #099773 115.28%));
    margin-top: -1px;
    text-align: center;
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    padding: 12px;
  }
  .sdp_donationBox{
   
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    box-sizing: border-box;
   
    padding: 16px;
  
  }
  .sdp_foundation_outer .swiper-slide:has(.sdp_donationBox){
   border: 1px solid #D5A37A;
    border-radius: 14px;
    height:auto;
  }
  .sdp_donationBox div{
    width:100%;
    row-gap:8px;
  }
  .sdp_foundation_outer .swiper-container {
    margin-top:12px;
     margin-bottom:32px;
  }
  .sdp_foundation_outer .swiper-slide{
  width:85%;
  margin-right:8px;
  }
 .sdp_foundation_outer .swiper-slide img{
width:100%;
    display: block;
}
 .sdp_foundation_outer .swiper-slide .sdp_donationBox img {
    width: 82px;
}
.sdp_foundation_outer .swiper-button-next, .sdp_foundation_outer .swiper-button-prev {
    background-color: #fff;
    border-radius: 50%;
    width: 30px !important;
    height: 30px !important;
    box-shadow: #ccc 0 1px 7px;
}
.sdp_foundation_outer .swiper-button-next:after, .sdp_foundation_outer .swiper-button-prev:after {
    font-size: 12px !important;
    color: #333;
    font-weight: 700;
}
    .sdp_foundation_outer h3 {
    color: #151515;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin: 0;
}


  .sdp_donationTitle{
    color: #151515;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
  }
  .sdp_donationBox div button{
    border-radius: 6px;
    border: 0.5px solid #E7E7E7;
    background: #FFF;
    height: 32px;
    min-width: 60px;
    text-align: center;
    padding: 0px 8px;
    font-size: 13px;
    color: #151515;
    font-weight: 500 !important;
    display: inline-block;
    margin-right: 4px;
    font-family: 'Rubik';
    cursor:pointer;
    position: relative;
  }

  .sdp_donationBox div button span {
    position: absolute;
    color: #FF6D1F;
    font-family: Rubik;
    font-size: 9px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    bottom: -12px;
    text-align: left;
    width: 100%;
    left: 0;
}


  .sdp_donationBox div button.crtDontionActive{
    background-color: #FF6D1F;
    color: #fff;
    box-shadow: none;
  }
  .sdp_donationBox div button:last-child{margin-right:0px;}
  .sdp_donationBox div button.inCart{
    background: #FF6D1F;
    color:#fff;
    box-shadow:none;
  }
  p.bottom_sdpdonation {
 color: #747474;
    font-family: Rubik;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 113%;
    margin: 0;
    display: block;
    margin-top: 8px;
    width: 100%;
}
  .sdp_couponsBox{
    border: 1px solid #D5A37A;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    box-sizing: border-box;
    background-color: #fff;
    border-radius: 14px;
    padding: 16px;
    margin-bottom: 16px;
    margin-top: 16px;
  }
  .sdp_couponBoxHead{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sdp_couponBoxHead span{
    color: #151515;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
  }
  .sdp_couponBoxHead span small{
    display: inline-block;
    width: 100%;
    color: #989898;
    font-size: 10px;
  }
  .sdp_couponBoxHead button{
        color: #FF6D1F;
    font-family: Rubik;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    height: 30px;
    background-color: #fff;
    border: none;
    box-shadow: none;
    outline: none;
    text-transform: capitalize;
    cursor: pointer;
    min-width:80px;
    text-align:right;
  }
  .sdp_cpListOuter{
    bordeR: 1px solid #D5A37A;
    display: flex;
    border-radius:14px;
    overflow:hidden;
  }
  .sdp_couponBoxContent{
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    display:none;
  }
  .sdp_couponBoxContent.sdp_cartCouponlistActive{ display:flex;}
  .sdp_cpListOuter p{ 
    margin:0px;
    color: #151515;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    margin:6px 0px;
  }
  .sdp_cpListOuter p.sdp_cpListCode{
    font-weight:500;
  }
  .sdp_cpListOuter p.sdp_cpListCode span{
    color:#989898;
    font-weight:400;
  }
  .sdp_cpListLeft{
    padding:10px;
  }
  .sdp_cpListRight{
        background-color: #D5A37A;
      display: flex;
      padding: 0px 10px;
  }
  .sdp_cpListRight button{
    height: 34px;
    width: 70px;
    align-self: center;
    border-radius: 2px;
    border: 0.5px solid #B75302;
    background: #FFF;
    font-size: 13px;
    font-family: 'Rubik';
    font-weight: 500;
    cursor:pointer;
    color:#151515;
  }
  ..sdp_cpListRight button span{
    color:#151515;
  }
  .sdp_cartFooterBtns{
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
    align-items: center;
  }
  .sdp_cartFooterBtns .cart__ctas{ width:50%;}
  .cart-drawer .cart__checkout-button {
      height: 44px;
    border-radius: 8px;
background: #FF6D1F !important;
box-shadow: 0 4px 12px 0 rgba(255, 109, 31, 0.42);
    font-weight:500 !important;
color: #FAFAFA;
text-align: center;
font-size: 14px;
font-style: normal;
line-height:1.1; /* 120.856% */
  }
  .sdp_cartEDT{
    width: 100%;
    padding: 0px 6px 6px 6px;
    font-size: 13px;
    color: #151515;
    display:none;
  }
  .sdp_cartEDT span:first-child{font-weight:300;}
  .sdp_cartEDT span:last-child{
    font-weight: 600;
    color: #044B9A;
  }
  .sdp_cartOptionList{
    display: flex;
    width: 100%;
    gap: 6px;
  }
  .sdp_cartOptionList .product-option{ margin:0px !important;}
  .sdp_cartPinCodeWidget{
    border: 1px solid #D5A37A;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    box-sizing: border-box;
    background-color: #fff;
    border-radius: 14px;
    padding: 6px 6px 6px 16px;
    margin-bottom: 16px;
    justify-content: space-between;
    margin-top:0px;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    color:#151515;
    align-items: center;
  }
  .sdp_cartPinCodeWidget input{
    width: calc(70% - 6px);
    padding: 10px 0px;
    border: none;
    text-align: left;
    box-sizing: border-box;
    outline: none;
    background-color: #fff;
  }
  .sdp_cartPinCodeWidget button{
    border-radius: 14px;
    background: #FF6D1F;
    outline: none;
    box-shadow: none;
    border: 1px solid #ff6d1f;
    color: #fff;
    padding: 10px 16px;
    font-size: 13px;
    font-weight: 600;
    cursor:pointer;
    width:calc(30% - 6px);
  }
  
  .sdp_cartShipping i.cartShippingMsg{
    font-size: 10px;
    font-weight: 300;
    text-decoration: none !important;
    display: inline-block;
    width: 100%;
    letter-spacing: -.5px !important;
    position: relative;
    top: -4px;
  }
  .sdp_cartDeliveryHeading{
    color: #151515;
    font-family: Rubik;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    margin-bottom: 6px;
    margin-top: 0px !important;
    display: inline-block;
    margin-top: 12px !important;
    width: 100%;
  }
.sdp_CPE{
       font-size: 12px;
    color: red;
    position: relative;
    top: -16px;
}
.car_wal_error{
  margin:0;
  font-size:12px;
  color:red;
  display:none;
}
  @media(max-width:766px){
    .sdp_donationBox div{
      display:flex;
    }
   
    .sdp_donationBox div button{
      margin-right:10px;
    }
    .sdp_donationBox div button:last-child{
      margin-right:0px;
    }
    .cart-inner {
        padding: 10px;
    }
    .cart-drawer .cart__checkout-button{
      height:44px;
      font-size:14px;
    }
  }

  
</style><cart-drawer class="drawer is-empty">
  <div id="CartDrawer" class="cart-drawer">
    <div id="CartDrawer-Overlay" class="cart-drawer__overlay"></div>
    <div class="drawer__inner" role="dialog" aria-modal="true" aria-label="Your cart" tabindex="-1"><div class="drawer__inner-empty">
          <div class="cart-drawer__warnings center">
            <div class="cart-drawer__empty-content">

                 <div class="cartd_empty">
               <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/image_31958.png?v=1740462985" alt="Empty cart">
              <p>Your cart is empty</p>
              <button class="drawer__close" type="button" onclick="this.closest('cart-drawer').close()" aria-label="Close"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" role="presentation" class="icon icon-close" fill="none" viewBox="0 0 18 17">
  <path d="M.865 15.978a.5.5 0 00.707.707l7.433-7.431 7.579 7.282a.501.501 0 00.846-.37.5.5 0 00-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 10-.707-.708L8.991 7.853 1.413.573a.5.5 0 10-.693.72l7.563 7.268-7.418 7.417z" fill="currentColor">
</path></svg>
</button>
              

                      <div class="carrd_button">
            <a href="javascript:void(0)" onclick="this.closest('cart-drawer').close()"> Continue Shopping</a>
        </div>
           </div>
             
            </div>
          </div>

          <div class="cartd_foundation">
  <div class="empty_cartd_head">
    <p>Your purchase makes a difference</p>
  </div>
  <a href="https://foundation.headsupfortails.com/">
  
    <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/foundationgif_2_360.gif?v=1747733359" alt="HPC Foundation" loading="lazy">
  </a>
</div>
<div class="SDP_surveyOuter"></div>
<div class="cartd_swiper">
  <div class="empty_cartd_head">
    <p>Add more joy to your pet's cart!</p>
  </div>
  <div class="swiper">
    <div class="swiper-wrapper">
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/cat-toys">
         <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_toys_79bf694c-2c5c-4f18-8cac-626ccf76c503.webp?v=1742375228" alt="Cat toys" loading="lazy">
        </a>
      </div>
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/collars-leashes-harnesses">
           <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/CLH_for_dogs.webp?v=1742375228" alt="Cat toys" load="" ing="lazy">
        </a>
      </div>
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/yakies-chew-bone">
            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Yakies_for_dogs.webp?v=1742375228" alt="Cat toys" loading="lazy">
       
        </a>
      </div>
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/dog-bowls-feeders-food-mats">
                    <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/bowls_for_dogs.webp?v=1742375228" alt="Cat toys" loading="lazy">
        </a>
      </div>
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/saras-wholesome-fresh-dog-food">
          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Saras_Wholesome_Food_e98d8515-7c28-4865-9da1-46527afa9353.webp?v=1742375228" alt="Cat toys" loading="lazy">
        </a>
      </div>
      <div class="swiper-slide">
        <a href="https://headsupfortails.com/collections/cat-litter">
           <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/cat_litter_f732e199-99e6-47f2-9157-c35a0421f10a.webp?v=1742375228" alt="Cat toys" loading="lazy">
        </a>
      </div>
    </div>
    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
  </div>
</div>
</div><div class="drawer__header"> <!-- Cart Header -->
        <p class="drawer__heading">My Bag<span> (0 Items)</span></p>
        <button class="drawer__close" type="button" onclick="this.closest('cart-drawer').close()" aria-label="Close"><svg width="30" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="9" height="16" fill="#E5E5E5"></rect>
<g clip-path="url(#clip0_2_3)">
<rect width="411" height="1007" transform="translate(-23 -40)" fill="white"></rect>
<g filter="url(#filter0_d_2_3)">
<rect x="-23" y="-40" width="411" height="68" fill="white"></rect>
</g>
<path d="M15 8H1" stroke="#333333" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M8 15L1 8L8 1" stroke="#333333" stroke-linecap="round" stroke-linejoin="round"></path>
</g>
<defs>
<filter id="filter0_d_2_3" x="-27" y="-44" width="419" height="76" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"></feColorMatrix>
<feOffset></feOffset>
<feGaussianBlur stdDeviation="2"></feGaussianBlur>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"></feColorMatrix>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2_3"></feBlend>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2_3" result="shape"></feBlend>
</filter>
<clipPath id="clip0_2_3">
<rect width="411" height="1007" fill="white" transform="translate(-23 -40)"></rect>
</clipPath>
</defs>
</svg>
</button>
      </div> <!-- Cart header ends -->

           
      <cart-drawer-items class=" is-empty">

         
         
         
         
              
         
         
          
           

         
         
         
         
         
         
         
         
         
         
        
         

         
         




        <div class="ddf" style="padding-top:12px;">
          <form action="/cart" id="CartDrawer-Form" class="cart__contents cart-drawer__form" method="post">
          <div id="CartDrawer-CartItems" class="drawer__contents js-contents"><p id="CartDrawer-LiveRegionText" class="visually-hidden" role="status"></p>
            <p id="CartDrawer-LineItemStatus" class="visually-hidden" aria-hidden="true" role="status">Loading...</p>
          </div>
          <div id="CartDrawer-CartErrors" role="alert"></div>
        </form>

          </div>
      
        
      </cart-drawer-items>
      <div class="drawer__footer">
      <!-- coupon code -->
        


         
         
        <div class="cart-inner sdp_cartFooterBtns"><!-- Start blocks-->
        <!-- Subtotals-->

        <div class="cart-drawer__footer">
        <div class="sdp_inner_footer">
          <div class="totals" role="status">
           
            <p class="totals__subtotal-value">₹0.00</p>
          </div>

         

         
        </div>
    </div>

        <!-- CTAs -->

        <div class="cart__ctas">
          <noscript>
            <button type="submit" class="cart__update-button button button--secondary" form="CartDrawer-Form">
              Update
            </button>
          </noscript>
      
         


          <button type="button" id="checkout2" onclick="handleFloCheckoutBtn()" class="cart__checkout-button button" name="checkout2">
            Check out
          </button>
          
          
         
        </div>
      </div>
      </div>
      

            <div class="cart_discoun_drawer" style="display:none;" id="cart_discoun_drawer">
<div class="cartDiscountsuccess"></div>
  <div class="cartDiscounerror"></div>
 <div class="cart_coupon-popup">

     <div class="cart_applyback">
      <div class="cart_backicon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M19 12H5" stroke="#0F0F0F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M12 19L5 12L12 5" stroke="#0F0F0F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
</div> 
    <h2>Apply Coupon</h2>
</div> 


<div class="cart_after_header">
     <!-- cart_coupon Input -->
       <div class="cart_coupon_inputtop">
    <div class="cart_coupon-input inputborder_cartd">
       <input class="cartdiscInput manualCoupon" type="text" placeholder="Enter discount code">
    <button type="button" class="applyManualCoupon">Apply</button>
	</div>
	   


  

    </div>

      <div class="cart_all_coupon">
        
         
          

          
            <div class="no_copounFound">
            <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/no-coupon.png?v=1759235760">
              <h2>No Coupon Found</h2>
              <p>Uh-oh! Looks like there are no coupons<br> available right now.</p>
            </div>
          

      </div>
 </div>
   </div>
   
   </div>


    </div>
  </div>


</cart-drawer><script>
  document.addEventListener('DOMContentLoaded', function() {
    function isIE() {
      const ua = window.navigator.userAgent;
      const msie = ua.indexOf('MSIE ');
      const trident = ua.indexOf('Trident/');

      return (msie > 0 || trident > 0);
    }

    if (!isIE()) return;
    const cartSubmitInput = document.createElement('input');
    cartSubmitInput.setAttribute('name', 'checkout');
    cartSubmitInput.setAttribute('type', 'hidden');
    document.querySelector('#cart').appendChild(cartSubmitInput);
    document.querySelector('#checkout').addEventListener('click', function(event) {
      document.querySelector('#cart').submit();
    });
  });
</script><style>
  .lg-app-widget {
    display: none;
    position: relative;
    width: 100%;
    z-index: 9;
    background-image: url('https://cdn.shopify.com/s/files/1/0086/0795/7054/files/bg_94278e94-5220-4aa9-9aeb-46d8ba54372b.png?v=1770978913');
    background-position:center;
    background-repeat:no-repeat;
    background-size:100% 100%;
    padding: 11px 12px 11px 40px;
    font-family: inherit;
  }
  .lg-app-widget__content {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .lg-app-widget__icon
  {
    height:38px;
  }
  .lg-app-widget__icon img {
    width: 38px;
    height: 38px;
    border-radius: 8px;
  }

  .lg-app-widget__text {
    flex: 1;
  }

  .lg-app-widget__title {
    color: #0F0F0F;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    letter-spacing: -.2px !important;
  }

  .lg-app-widget__subtitle {
    color: #0F0F0F;
    font-size: 13px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -.2px !important;
  }

  .lg-app-widget__button {
    color: #fff;
    padding: 10px;
    color: #FFF;
    text-align: center;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-decoration: none;
    white-space: nowrap;
    border-radius: 8px;
    background: #0F0F0F;
    box-shadow: 0 4px 12px 0 rgba(15, 15, 15, 0.22);
  }

  .lg-app-widget__close {
        position: absolute;
        left: 12px;
        top: 20px;
        background:none;
        border:none;
        cursor: pointer;
        padding:0px;
    }
@media (max-width: 767px) {
    .lg-app-widget_active {
        display: block;
    }
}
</style><div class="lg-app-widget" id="lgAppWidget">
  
  <button class="lg-app-widget__close" id="lgAppWidgetClose">
    <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/x.svg?v=1770964583">
  </button>

  <div class="lg-app-widget__content">
    
    <div class="lg-app-widget__icon">
      <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/HpcBlacklogo.svg?v=1774878002" alt="App Icon">
    </div>

    <div class="lg-app-widget__text">
      <div class="lg-app-widget__title">
        Download HPC App
      </div>
      <div class="lg-app-widget__subtitle">
        Get ₹300 off on 1st order <span><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/heart_0c8f2e64-dcfd-46ab-84f9-6e70a30448be.svg?v=1770979001"></span>
      </div>
    </div>

    <a href="https://onelink.to/hpc" class="lg-app-widget__button">
      Get App
    </a>

  </div>
</div><script>
\$("document").ready(function(){
    var HDA_widget = localStorage.getItem('HDA_widget');
    if(!HDA_widget){
      \$(".lg-app-widget").addClass("lg-app-widget_active");
      \$(".mob_home_header").addClass("mob_home_header_app");
    }
    \$(".lg-app-widget__close").click(function(){
      \$(".lg-app-widget").removeClass("lg-app-widget_active");
       \$(".mob_home_header").removeClass("mob_home_header_app");
      localStorage.setItem('HDA_widget','true');
    })

    \$(".lg-app-widget a").click(function(){
      localStorage.setItem('HDA_widget','true');
    })
    
  })
  
</script><div id="shopify-section-header" class="shopify-section">
<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-menu-drawer.css?v=182311192829367774911782735767" media="print" onload="this.media='all'">

<link rel="stylesheet" href="//headsupfortails.com/cdn/shop/t/937/assets/component-cart-items.css?v=76330016502418018771782735767" media="print" onload="this.media='all'">

<link href="//headsupfortails.com/cdn/shop/t/937/assets/component-cart-drawer.css?v=45449142526822555661782735767" rel="stylesheet" type="text/css" media="all">
  <link href="//headsupfortails.com/cdn/shop/t/937/assets/component-cart.css?v=110429444541577251051782735767" rel="stylesheet" type="text/css" media="all">
  <link href="//headsupfortails.com/cdn/shop/t/937/assets/component-totals.css?v=86168756436424464851782735767" rel="stylesheet" type="text/css" media="all">
  <link href="//headsupfortails.com/cdn/shop/t/937/assets/component-price.css?v=165053594569745975521782735767" rel="stylesheet" type="text/css" media="all">
  <link href="//headsupfortails.com/cdn/shop/t/937/assets/component-discounts.css?v=152760482443307489271782735767" rel="stylesheet" type="text/css" media="all">
  <link href="//headsupfortails.com/cdn/shop/t/937/assets/component-loading-overlay.css?v=167310470843593579841782735767" rel="stylesheet" type="text/css" media="all">
 
<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-menu-drawer.css?v=182311192829367774911782735767" rel="stylesheet" type="text/css" media="all"></noscript>
 
<noscript><link href="//headsupfortails.com/cdn/shop/t/937/assets/component-cart-items.css?v=76330016502418018771782735767" rel="stylesheet" type="text/css" media="all"></noscript>


<script src="//headsupfortails.com/cdn/shop/t/937/assets/details-disclosure.js?v=153497636716254413831782735767" defer="defer"></script>
<script src="//headsupfortails.com/cdn/shop/t/937/assets/details-modal.js?v=4511761896672669691782735767" defer="defer"></script>
<script src="//headsupfortails.com/cdn/shop/t/937/assets/cart-notification.js?v=160453272920806432391782735767" defer="defer"></script><script src="//headsupfortails.com/cdn/shop/t/937/assets/cart-drawer.js?v=164760512714183164401782738699" defer="defer"></script>
 <link href="//headsupfortails.com/cdn/shop/t/937/assets/brand_menu_css.css?v=93814380272081860681782735767" rel="stylesheet" type="text/css" media="all">

 
<script>
  function autoLoginDesktop(){
    const kpAccount =  document.getElementById('kp-account2')
        document.getElementById('kwik-pass-text2').textContent = "Account";
        if(kpAccount){
           kpAccount.removeAttribute('onclick');
            kpAccount.classList.add('kwik-pass-account2');
              document.getElementsByClassName('kwik-pass-account2')[0].addEventListener('click', function(e){
              handleShopifyLogin(e,"/account")
            });
        }
      }
      window.addEventListener('user-loggedin', function(event) {
         const { token } = event?.detail;
         if (token){
           autoLoginDesktop();
         }
      });
    document.addEventListener('DOMContentLoaded',function () {
      var userToken = localStorage.getItem('KWIKSESSIONTOKEN');
      if (userToken){
        autoLoginDesktop();
      }
  })
  
</script>


<link href="//headsupfortails.com/cdn/shop/t/937/assets/desktop_header_2025.css?v=52415896655018100001782735767" rel="stylesheet" type="text/css" media="all">
<link href="//headsupfortails.com/cdn/shop/t/937/assets/swiper-bundle.min.css?v=141358594115730044641782735767" rel="stylesheet" type="text/css" media="all">

<div class="wh_top_headerouter">
<div class="wh_header">


        <div class="wh_notification">
            <div class="wh-container">
                <div class="wh_notification_flex">
                    <div class="wh_notif_left">
                        <ul>
                            <li><a href="http://petadoption.headsupfortails.com/" target="_blank">Adopt Joy <span style="    border-radius: 4px;
    background: #ff6d1f;
    padding: 0px 4px;
    font-size: 12px;">New</span></a></li>
                            <li><a href="https://stores.headsupfortails.com/" target="_blank">Store Locator</a></li>
                          
                            <li>   <a href="https://headsupfortails.clickpost.ai/" target="_blank">Track Order</a></li>
                        </ul>
                    </div>

                    <div class="wh_notify_right">
                <a href="https://headsupfortails.com/collections/hpc-outlet"> Up to 60% Off – Limited Time!</a>
                    </div>
                </div>
            </div>

        </div>



        <div class="wh_top_header">

            <div class="wh-container">
                <div class="wh_top_heading_flex">
                    <div class="wh_toph_left">
                        <div class="wh_logo">
                            <a href="https://headsupfortails.com"> 
                             <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Group_1410089513.svg?v=1756968653" alt="Hyderabad Persian Cats">
                             <!-- <img
                                    src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_logo_1.svg?v=1766409500"
                                     alt="Hyderabad Persian Cats"> -->
                            </a>
                        </div>

                        <div class="wh_search" style="position:relative;">
                              
                               
<div class="wz-searchbox-desktop-wrapper">
  <div class="wz-searchbox-desktop-wrapper-inner wz-search-bar-container wz-desktop-searchbox wz-hidden-mobile">
    <form>
      <div class="wz-search-bar wz-hidden-mobile wz-for-desktop" id="wz-search-desktop">
        <input type="text" class="wz-search-input" name="wz" placeholder="" value="" autocapitalize="off" autocomplete="off" autocorrect="off">
        <svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="wz-autocomplete-cross-icon" style="display:none;">
          <path d="m12 10.93 5.719-5.72c.146-.146.339-.219.531-.219.404 0 .75.324.75.749 0 .193-.073.385-.219.532l-5.72 5.719 5.719 5.719c.147.147.22.339.22.531 0 .427-.349.75-.75.75-.192 0-.385-.073-.531-.219l-5.719-5.719-5.719 5.719c-.146.146-.339.219-.531.219-.401 0-.75-.323-.75-.75 0-.192.073-.384.22-.531l5.719-5.719-5.72-5.719c-.146-.147-.219-.339-.219-.532 0-.425.346-.749.75-.749.192 0 .385.073.531.219z"></path>
        </svg>
        <span class="wz-input-close-btn"></span>
      </div>
    </form>
  </div>
</div>

<script>
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      const searchInputBox = document.querySelector('.wz-search-bar.wz-hidden-mobile input');
      const searchInputCrossBtn = document.querySelector(
        '.wz-searchbox-desktop-wrapper-inner .wz-autocomplete-cross-icon'
      );

      if (!searchInputBox || !searchInputCrossBtn) return;

      searchInputBox.addEventListener('focus', () => {
        searchInputCrossBtn.style.display = searchInputBox.value.trim().length >= 0 ? 'block' : 'none';
      });
      searchInputBox.addEventListener('blur', () => {
        searchInputCrossBtn.style.display = 'none';
      });
    }, 100);
  });
</script>


<style>
    .wz-desktop-searchbar-container {
      cursor: pointer;
    }
    .wz-hidden-mobile {
      display: inline-block;
  }

   .wz-searchbox-desktop-wrapper {
      position: relative;
      padding: 0px;
      background: #fff;
      box-shadow: none;
      transform: none;
      width: calc(50% - 12px);
  }

    .wz-search-bar.hidden-mobile {
      position: relative;
      width: 100%;
      /* max-width: 600px; */
    }

   .wz-searchbox-desktop-wrapper-inner {
      position: relative;
      margin: 0 auto;
      text-align: center;
      /* max-width: 600px; */
      width: 100%;
  }

    .wz-search-bar input {
      height: 40px!important;
      min-width: 180px;
      max-width: 100%;
      width: 100%;
      border-radius: 6px;
      border: 1px solid var(--Brand-Disable, #C1C7CD);
      background: #f2f4f8;
      padding-left: 52px;
      padding-right: 16px;
      color: var(--Brand-sec_primary, #878B8F);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 24px;
      background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/search-sharp.svg?v=1736400143);
      background-repeat: no-repeat;
      background-size: 24px;
      background-position: center left 16px;
  }


    .wz-searchbox-desktop-wrapper-inner svg.wz-autocomplete-cross-icon {
      cursor: pointer;
      position: absolute;
      right: 12px;
      top: 10px;
      height: 18px;
      width: 18px;
  }


    /* @media only screen and (max-width:1480px) {
         .HorizontalList--spacingExtraLoose .HorizontalList__Item {
      		margin-right: 17px;
      		margin-left: 17px;
  	}


      } */

  @media only screen and (min-width: 768px) and (max-width: 1200px) {
    .wz-searchbox-desktop-wrapper {
      min-width: 50%;
  }
  }

    @media only screen and (max-width:767px) {

      .wz-searchbox-desktop-wrapper {
      /* width: 350px;
      transform: translate(-45%, 0%); */
        display: none;
      }
      .wz-hidden-mobile {
            display: none!important;
        }

    }


      @media only screen and (max-width:1024px) {


    .wz-search-bar input {
      height: 40px!important;
      margin-bottom: 0px;
      font-size: 14px!important;
      
      border-radius: 12px;
      border: .8px solid #D5D6D7;
      background-color: #f5f5f5;
      background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/searchmobs.png?v=1736415645);
      background-repeat: no-repeat;
      padding-left: 40px;
      background-size: 20px;
      background-position: center left 14px;
      width: 100%;
    }
        .mob_top_search .wz-mobile-searchbox.hidden-desktop {
      margin: 0;
      padding: 0;
  }
        .wz-search-bar {
              position: relative;
              margin: 0 0 5px;
          }
      }
        /* @media only screen and (max-width:767px) {


          .st-search-bar input {
                background-position-x: 15px!important
            }
        } */
</style>

                        </div>
                    </div>

                    <div class="wh_toph_right">
   

                        <div class="wh_toph_r_left">
                            <div class="h_location h_location_withoutuser  wh_location wh_flex ">
                                       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 8.67188C4.5 4.67875 7.89479 1.5 12 1.5C16.1052 1.5 19.5 4.67875 19.5 8.67188C19.5 10.923 18.2829 13.7082 16.9495 16.1155C15.5963 18.559 14.0377 20.7603 13.2019 21.8891C13.064 22.0776 12.8837 22.231 12.6755 22.337C12.4663 22.4435 12.2348 22.499 12 22.499C11.7652 22.499 11.5337 22.4435 11.3245 22.337C11.1163 22.231 10.9359 22.0776 10.798 21.889C9.96224 20.7598 8.40373 18.5577 7.05043 16.1139C5.71719 13.7064 4.5 10.9214 4.5 8.67188ZM12 3C8.65209 3 6 5.57656 6 8.67188C6 10.5004 7.03281 12.9859 8.36265 15.3872C9.66887 17.746 11.1818 19.886 12 20.9917C12.8181 19.8865 14.3311 17.7473 15.6374 15.3888C16.9671 12.9878 18 10.5021 18 8.67188C18 5.57656 15.3479 3 12 3Z" fill="#21272A"></path>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 7.5C11.1716 7.5 10.5 8.17157 10.5 9C10.5 9.82843 11.1716 10.5 12 10.5C12.8284 10.5 13.5 9.82843 13.5 9C13.5 8.17157 12.8284 7.5 12 7.5ZM9 9C9 7.34315 10.3431 6 12 6C13.6569 6 15 7.34315 15 9C15 10.6569 13.6569 12 12 12C10.3431 12 9 10.6569 9 9Z" fill="#21272A"></path>
        </svg>
                              <p data-location="122001" id="usr_location">
                                Location
                              </p>
                            </div>

                            <div class="wh_whislist wh_flex">
                         
                                  
                                       <a href="javascript:void(0)" onclick="handleKpAndShopifyLogin(window.location.pathname)">       <svg xmlns="http://www.w3.org/2000/svg" width="25" height="23" viewBox="0 0 25 23" fill="none">
                                    <path d="M15.6973 2.46387C17.1414 2.10302 18.6046 2.19721 19.918 2.75586L19.917 2.75684C21.0776 3.24866 22.0583 4.08994 22.7275 5.16504H22.7285C23.4291 6.28732 23.7742 7.63317 23.749 9.0459C23.692 12.2329 21.3509 15.1446 19.0127 17.2949C16.6354 19.4812 14.0656 21.0561 13.2061 21.5586C12.992 21.6837 12.7485 21.75 12.5 21.75C12.2515 21.75 12.008 21.6837 11.7939 21.5586C10.9345 21.0562 8.36448 19.482 5.9873 17.2959C3.64919 15.1457 1.30842 12.2338 1.25098 9.04688C1.22551 7.63385 1.57079 6.28759 2.27148 5.16504C2.94065 4.08989 3.92145 3.24779 5.08203 2.75586V2.75684C6.39528 2.19796 7.85781 2.10302 9.30176 2.46387C10.4306 2.74589 11.516 3.30496 12.5 4.08594C13.4839 3.30508 14.5687 2.74593 15.6973 2.46387Z" stroke="#0F0F0F" stroke-width="1.5"></path>
                                </svg> Wishlist</a>
                                  
                            </div>

                            <div class="wh_cart wh_flex" data-drawer-trigger="" aria-controls="drawer-name" aria-expanded="false" id="cart-icon-bubble">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none">
                                    <g clip-path="url(#clip0_712_8826)">
                                        <path d="M4.48462 2.81396H18.469C19.8102 2.81396 21.0462 3.96176 21.177 5.61865L22.1008 17.3169C22.3104 19.9716 20.4158 22.0933 18.2034 22.0933H4.75024C2.53789 22.0933 0.643285 19.9716 0.852783 17.3169L1.77661 5.61865C1.90737 3.96176 3.1434 2.81396 4.48462 2.81396Z" stroke="#0F0F0F" stroke-width="1.72151"></path>
                                        <path d="M14.6595 6.07955C14.3869 7.71138 13.076 9.85602 11.5142 10.0773C10.6242 10.2034 9.7427 9.97939 9.01664 9.48725C7.88916 8.723 7.51345 7.29141 7.1394 5.98169V5.98169" stroke="#0F0F0F" stroke-width="1.43459"></path>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_712_8826">
                                            <rect width="22.9535" height="22.9535" fill="white"></rect>
                                        </clipPath>
                                    </defs>
                                </svg>

              <div class="cart-count-bubble1">
                <span aria-hidden="true"></span>
                <span class="visually-hidden">0 items</span>
              </div><p>Cart</p>
                            </div>
                        </div>

                        <div class="wh_toph_r_right">

                              
          <button type="button" class="wh_top_login" id="kp-account2" onclick="handleKpAndShopifyLogin(window.location.pathname)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="17" viewBox="0 0 14 17" fill="none">
  <path d="M3.69043 8.68262V8.68359C3.69301 8.68416 3.7049 8.68628 3.72852 8.69629C3.75512 8.70757 3.7899 8.72523 3.83691 8.75195L4.01953 8.86426L4.70898 9.30859C4.98702 9.48594 5.33738 9.63608 5.73242 9.76367C6.14812 9.898 6.57472 9.96777 7 9.96777C7.42522 9.96773 7.85212 9.8981 8.26758 9.76367L8.2666 9.7627C8.662 9.63498 9.01194 9.48577 9.29004 9.30859H9.29102C9.54914 9.14368 9.78074 8.99386 9.97949 8.86426C10.131 8.7656 10.2172 8.71892 10.2705 8.69629L10.3086 8.68359C10.5848 8.68359 10.841 8.7182 11.0742 8.78418L11.2998 8.86035C11.6043 8.98101 11.8562 9.14123 12.0557 9.33203C12.2585 9.52598 12.4457 9.76876 12.6094 10.0566C12.7719 10.3426 12.9027 10.6395 12.998 10.9375C13.07 11.1622 13.1341 11.4053 13.1885 11.6631L13.2393 11.9268C13.3035 12.2854 13.3463 12.6201 13.3672 12.9219V12.9229C13.3885 13.2276 13.4003 13.5472 13.4004 13.8721C13.4003 14.6117 13.17 15.1536 12.7588 15.5449C12.3462 15.9375 11.7859 16.1572 11.04 16.1572H2.95996C2.30761 16.1572 1.79703 15.9893 1.40332 15.6846L1.24121 15.5449C0.829926 15.1531 0.599664 14.6112 0.599609 13.8721C0.599609 13.5489 0.610581 13.2293 0.631836 12.9229V12.9219C0.652771 12.6194 0.695582 12.2847 0.759766 11.9268C0.823738 11.5704 0.906055 11.2374 1.00195 10.9375C1.09739 10.6394 1.22724 10.3426 1.38965 10.0566C1.55271 9.76953 1.74058 9.52725 1.94336 9.33301C2.14306 9.14194 2.39515 8.98074 2.69922 8.86035C2.98982 8.74525 3.322 8.68262 3.69043 8.68262Z" fill="white" stroke="white" stroke-width="1.2"></path>
  <path d="M6.89355 0.599609C7.8443 0.59967 8.65299 0.934784 9.32617 1.60742V1.6084C9.9995 2.28181 10.3349 3.09021 10.335 4.04102C10.335 4.93286 10.0407 5.69968 9.44922 6.34668L9.32715 6.47461C8.65402 7.14782 7.84476 7.48334 6.89355 7.4834C5.94258 7.4834 5.13338 7.14778 4.45996 6.47461C3.78667 5.80142 3.45117 4.99231 3.45117 4.04102C3.45125 3.09013 3.78684 2.28153 4.45996 1.6084C5.13318 0.935208 5.94214 0.599609 6.89355 0.599609Z" fill="white" stroke="white" stroke-width="1.2"></path>
</svg>






 <span>Login/Sign Up</span>
          </button>
        

                        </div>



                    </div>
                </div>
            </div>


        </div>





        <div class="wh_top_menu">

            <div class="wh-container">

                <div class="wh_top_menu_inner">

                    <div class="wh_top_menu_left">
                        <ul>
                            <li class="wh_submenu">
                                <a href="javascript:void(0)">
                                    Dogs  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.93738 5.27539L8.99988 10.3379L14.0624 5.27539L15.2556 6.46863L8.99988 12.7244L2.74414 6.46863L3.93738 5.27539Z" fill="#21272A"></path>
                                    </svg></a>
                                    
                                <div class="wh_mega-menu">
                                    <div class="wh_mega-columns">
                                 
                                             
                                                   
                                        <div class="wh_mega-column">
                                          
                                                
                                            <div class="wh_mega-menu-group">                                        
                                                     
                                                       
                                                           <h4><a href="https://headsupfortails.com/collections/dog-food">Dog Food</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/saras-wholesome-fresh-dog-food">Daily Meals<span>Homely Meals</span></a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dry-dog-food">Dry Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/wet-dog-food">Wet Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/gluten-and-grain-free-dog-food">Grain Free</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/all-puppy-food">Puppy Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/hypoallergenic-dog-food">Hypoallergenic</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-veterinary-food">Veterinary Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/food-toppers-gravy">Food Toppers &amp; Gravy</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-food">All Dog Food</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                          
                                            <div class="wh_mega-menu-group">
                                                     
                                                       
                                                  
                                                       
                                                          <h4><a href="https://headsupfortails.com/collections/dog-grooming">Dog Grooming</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/dog-brushes-combs">Brushes &amp; Combs</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dry-bath-wipes-perfume">Dry Bath, Wipes &amp; Perfume</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/ear-eye-pawcare">Ear, Eye &amp; PawCare</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-oral-dental-solutions">Oral Care</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-shampoos-conditioners">Shampoo &amp; Conditioner</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/tick-flea-solutions">Tick &amp; Flea Control</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-grooming">All Dog Grooming</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                
                                            </div>
                                            
                                                  
                                        </div>

                                        <!-- Column 2 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                              

                                                
                                                       
                                                  
                                                       
                                                  
                                                       
                                                      <h4><a href="https://headsupfortails.com/collections/dog-treats-biscuits">Dog Treats <span class="wh_sub_span">#1 Treats</span></a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/dog-biscuits">Biscuits &amp; Snacks</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-chews">Soft &amp; Chewy</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/natural-treats">Natural Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/puppy-treats">Puppy Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/vegetarian-treats">Vegetarian Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dental-chew">Dental Chew</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/grain-free-treats">Grain Free Treat</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-treats-biscuits">All Dog Treats</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                            <div class="wh_mega-menu-group">
                                                 
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                         <h4><a href="https://headsupfortails.com/collections/collars-leashes-harnesses">Walk Essentials</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/collars">Collar</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-leashes">Leash</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/harnesses">Harness</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-name-tags">Name Tags</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/personalised-collars-and-leashes">Personalised </a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/collars-leashes-harnesses">All Walk Essentials</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                        </div>

                                        <!-- Column 3 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                               
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                          <h4><a href="https://headsupfortails.com/collections/dog-toys">Dog Toys</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/balls">Balls</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/chew-toys">Chew Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/crinkle-dog-toys">Crinkle Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/fetch-tug-toys">Fetch Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/interactive-toys">Interactive Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/plush-toys">Plush Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/rope-toys">Rope Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/squeaker-toys">Squeaker Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-toys">All Dog Toys</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                            <div class="wh_mega-menu-group">
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                         <h4><a href="https://headsupfortails.com/collections/dog-bedding">Dog Bedding</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/pet-mats">Mats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-beds">Beds</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/personalised-bedding">Personalised Bedding</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-tents">Tents</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/blankets-cushions">Blankets &amp; Cushions</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-bedding">All Dog Bedding</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                        </div>

                                        <!-- Column 4 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                                
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                         <h4><a href="https://headsupfortails.com/collections/clothing-accessories">Dog Clothing &amp; Accessories</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/dog-t-shirts-and-shirts">T-Shirts &amp; Dresses</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-bow-ties-bandanas">Bow Ties &amp; Bandanas</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-raincoats">Raincoats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/personalised-clothing">Personalised </a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-sweatshirts">Sweatshirts</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-sweaters">Sweaters</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-jackets">Jackets</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/shoes-socks">Shoes &amp; Socks</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/clothing-accessories">All Dog Clothing</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                            <div class="wh_mega-menu-group">
                                                
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                       <h4><a href="https://headsupfortails.com/collections/dog-bowls-feeders-food-mats">Dog Bowls &amp; Diners</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/dog-bowls">Bowls</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/diners">Diners</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/water-fountains-travel-bowls">Travel &amp; Fountain</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-bowls-feeders-food-mats">All Bowls &amp; Diners</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                        </div>

                                        <!-- Column 5 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                               
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                    <h4><a href="https://headsupfortails.com/collections/pet-wellness">Dog Health &amp; Hygiene</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/dog-oral-care">Oral Care</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/supplements">Supplements</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/tick-flea-solutions">Tick &amp; Flea Control</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/pet-wellness">All Dog Health &amp; Hygiene</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                            <div class="wh_mega-menu-group">
                                                 
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                         <h4><a href="https://headsupfortails.com/collections/travel-supplies">Dog Travel &amp; Supplies</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/pet-kennels-carriers">Crates &amp; Carriers</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/travel-aids">Travel Aids</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/travel-supplies">All Travel Supplies</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                                       
                                                  
                                            </div>
                                        </div>

                                        <!-- Column 6 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                                
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                      <h4><a href="https://headsupfortails.com/collections/dog-training">Dog Training Essentials</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/training-sport">Agility</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-training">All Training Essentials</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dog-stain-odour-control">Stain &amp; Odour</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                            </div>
                                            <div class="wh_mega-menu-group">
                                                
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                      <h4><a href="https://headsupfortails.com/collections/ss2026-dog">Summer'26<span>New</span></a></h4>
                                                      <ul>
                                                      
                                                   </ul>
                                                 
                                                  
                                            </div>

                                            <div class="wh_mega-menu-group">
                                                <h4><a href="https://headsupfortails.com/collections/gift-ideas-for-pet-lovers">PET LOVERS <span>GIFT
                                                        CARDS</span></a></h4>

                                            </div>
                                        </div>


                                          
                                                      
                                             
                                                   
                                                      
                                             
                                                   
                                                      
                                             
                                                   
                                                      
                                             
                                                   
                                                      
                                    </div>
                                </div>
                                 <div class="submenuoverlay"></div>

                            </li>
                            <li class="wh_submenu">
                                <a href="javascript:void(0)">Cats  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.93738 5.27539L8.99988 10.3379L14.0624 5.27539L15.2556 6.46863L8.99988 12.7244L2.74414 6.46863L3.93738 5.27539Z" fill="#21272A"></path>
                                    </svg> </a>
            
                                <div class="wh_mega-menu">
                                    <div class="wh_mega-columns">
   
           
                                                      
           
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                               
                                                     
                                                      <h4><a href="https://headsupfortails.com/collections/cat-food">Cat Food</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-dry-food">Dry Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/wet-cat-food">Wet Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/grain-free-cat-food">Grain Free Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/kitten-food">Kitten Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-veterinary-food">Veterinary Food</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-supplements">Supplements</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-food">All Cat Food</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                              
                                            </div>
                                            <div class="wh_mega-menu-group">
                                               
                                                     
                                                  
                                                     
                                                      <h4><a href="https://headsupfortails.com/collections/cat-treats">Cat Treats</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-crunchy-treats">Crunchy Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/creamy-cat-treat">Creamy Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-grain-free-treats">Grain Free Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-chew-treats">Chew Treats</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-treats">All Cat Treats</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                                     
                                                  
                                              
                                            </div>
                                        </div>

                                        <!-- Column 2 -->
                                        <div class="wh_mega-column">
                                          <div class="wh_mega-menu-group">
                                               
                                                        
                                                  
                                                        
                                                  
                                                        
                                                      <h4><a href="https://headsupfortails.com/collections/cat-litter-accessories">Cat Litter &amp; Supplies</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-litter">Litter</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-toilets">Litter Trays</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-litter-scoop">Scooper</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-odour-control">Stain &amp; Odour</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-litter-accessories">All Litter &amp; Supplies</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                        
                                                  
                                                        
                                                  
                                                        
                                                  
                                                        
                                                  
                                                        
                                                  
                                                        
                                                  
                                              
                                            </div>
                                           <div class="wh_mega-menu-group">
                                               
                                                          
                                                  
                                                          
                                                  
                                                          
                                                  
                                                          
                                                      <h4><a href="https://headsupfortails.com/collections/cat-toys">Cat Toys</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/catnip">Catnip Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-interactive-toys">Interactive Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-plush-toys">Plush Toys</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/teaser-wand-toys">Teaser &amp; Wands</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-toys">All Toys</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                          
                                                  
                                                          
                                                  
                                                          
                                                  
                                                          
                                                  
                                                          
                                                  
                                              
                                            </div>
                                        </div>

                                        <!-- Column 3 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                                    
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                            <h4><a href="https://headsupfortails.com/collections/cat-beds-tents">Trees, Beds &amp; Scratchers</a></h4>
                                                            <ul>
                                                            
                                                              <li><a href="https://headsupfortails.com/collections/cat-beds">Beds</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-mats">Mats</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-tents">Tents</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-blankets-cushions">Blankets &amp; Cushions</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-trees">Trees &amp; Scratchers</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-ps-bed-mat">Personalised</a></li>
                                                              
                                                              <li><a href="https://headsupfortails.com/collections/cat-beds-tents">All Beds &amp; Scratchers</a></li>
                                                              
                                                        </ul>
                                                      
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                    
                                                  </div>
                                                  <div class="wh_mega-menu-group">
                                                    
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                        
                                                              
                                                            <h4><a href="https://headsupfortails.com/collections/ss2026-cat">Summer'26<span>New</span></a></h4>
                                                            <ul>
                                                            
                                                        </ul>
                                                      
                                                        
                                                    
                                                  </div>

                                                  <div class="wh_mega-menu-group">
                                                    <h4>
                                                        <a href="https://headsupfortails.com/collections/pet-kennels-carriers">Cat Crates &amp; Carriers</a>
                                                    </h4>

                                                  </div>

                                                 
                                                  

                                                   <div class="wh_mega-menu-group">
                                                    <h4>
                                                        <a href="https://headsupfortails.com/collections/gift-ideas-for-pet-lovers">PET LOVERS 
                                                            <span>GIFT CARDS</span></a>
                                                    </h4>

                                                  </div>
                                       
                                        </div>

                                        <!-- Column 4 -->
                                        <div class="wh_mega-column">
                                              <div class="wh_mega-menu-group">
                                               
                                                      
                                                  
                                                      
                                                  
                                                      
                                                  
                                                      
                                                  
                                                      
                                                  
                                                      
                                                      <h4><a href="https://headsupfortails.com/collections/cat-bowls-diners">Cat Bowls</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-bowls">Bowls</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-water-fountains-travel-bowls">Travel &amp; Fountain</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                      
                                                  
                                                      
                                                  
                                                      
                                                  
                                              
                                            </div>
                                           
                                        </div>

                                        <!-- Column 5 -->
                                        <div class="wh_mega-column">
                                          <div class="wh_mega-menu-group">
                                               
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                      <h4><a href="https://headsupfortails.com/collections/cat-collars-accessories">Cat Clothing &amp; Accessories</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-collars">Collars</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-collars-harnesses">Leash &amp; Harness Set</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-t-shirts-dresses">T-Shirt &amp; Dresses</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-name-tags">Name Tags</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-bow-ties-bandanas">Bow Ties &amp; Bandanas</a></li>
                                                        
                                                        <li><a href="/collections/cat-sweaters">Sweaters</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-collars-accessories">All Collars &amp; Accessories</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                  
                                                  
                                                  
                                                  
                                              
                                            </div>
                                         
                                        </div>

                                        <!-- Column 6 -->
                                        <div class="wh_mega-column">
                                            <div class="wh_mega-menu-group">
                                               
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                  
                                                       
                                                      <h4><a href="https://headsupfortails.com/collections/cat-grooming">Cat Grooming</a></h4>
                                                      <ul>
                                                      
                                                        <li><a href="https://headsupfortails.com/collections/cat-brushes-combs">Brushes &amp; Combs</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/dry-bath-wipes-perfume">Dry Bath, Wipes &amp; Perfume</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-ear-eye-pawcare">Ear, Eye &amp; PawCare</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-oral-care">Oral Care</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-shampoo-conditioner">Shampoo &amp; Conditioner</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-tick-flea">Tick &amp; Flea Control</a></li>
                                                        
                                                        <li><a href="https://headsupfortails.com/collections/cat-grooming">All Grooming</a></li>
                                                        
                                                   </ul>
                                                 
                                                  
                                                       
                                                  
                                              
                                            </div>
                                        
                                        </div>
                                         
                                                      
           
                                                      
           
                                                      
           
                                                      
                                    </div>
                                </div>
                                 <div class="submenuoverlay"></div>
                            </li>
                              <li class="wh_submenu wh_submenu--brand">
                              <a href="#">Brands <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.93738 5.27539L8.99988 10.3379L14.0624 5.27539L15.2556 6.46863L8.99988 12.7244L2.74414 6.46863L3.93738 5.27539Z" fill="#21272A"></path>
                                    </svg></a>
                                <div class="wh_mega-menu wh_mega-menu--brand">
    <div class="wh_mega-columns">
      <div class="wh_mega-column wh_mega-column--brand-list">
        <div class="wh_mega-menu-group wh_mega-menu-group--brand-alpha">
          <h4>SHOP BY BRAND</h4>
          <div class="brand-left-wrapper">
            <div class="brand-alpha-scroll">
              <ul class="brand-alpha-list">
                
                
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="A">
                      <a href="https://headsupfortails.com/collections/acana-dog-food-cat-food">Acana</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="A">
                      <a href="https://headsupfortails.com/collections/aeolus">Aeolus</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="A">
                      <a href="https://headsupfortails.com/collections/andis">Andis</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="A">
                      <a href="https://headsupfortails.com/collections/applaws">Applaws</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="A">
                      <a href="https://headsupfortails.com/collections/arden-grange">Arden Grange</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/back-in-the-day">Back In the Day</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/barkbutler-toys">Barkbutler</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bayer">Bayer</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/beaphar">Beaphar</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bellotta">Bellotta</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bio-groom">Bio-Groom</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/black-decker-toys">Black+Decker</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bramton">Bramton</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bravecto">Bravecto</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="B">
                      <a href="https://headsupfortails.com/collections/bubble-up">Bubble Up</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/canine-craving">Canine Craving</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/canine-creek">Canine Creek</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/cats-best">Cats Best</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/chappi">Chappi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/chip-chops">Chip Chops</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/chuckit">Chuckit!</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="C">
                      <a href="https://headsupfortails.com/collections/corise">Corise</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="D">
                      <a href="https://headsupfortails.com/collections/dash-dog">Dash Dog</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="D">
                      <a href="https://headsupfortails.com/collections/dogaholic">Dogaholic</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="D">
                      <a href="https://headsupfortails.com/collections/drools">Drools</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="E">
                      <a href="https://headsupfortails.com/collections/earthbath">Earthbath</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="E">
                      <a href="https://headsupfortails.com/collections/elanco">Elanco</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="E">
                      <a href="https://headsupfortails.com/collections/emily-pets">Emily Pets</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/farmina">Farmina</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/first-bark">First Bark</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/flexi">Flexi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/fofos-toys">FOFOS</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/forcans">Forcans</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/frontline">Frontline</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="F">
                      <a href="https://headsupfortails.com/collections/furlicks">Furlicks</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="G">
                      <a href="https://headsupfortails.com/collections/gigwi">GiGwi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="G">
                      <a href="https://headsupfortails.com/collections/gnawlers">Gnawlers</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="G">
                      <a href="https://headsupfortails.com/collections/goodies">Goodies</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/happi-doggy">Happi Doggy</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/happi-skippi">Happi Skippi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/brand-happy-sushi">Happy Sushi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/hasbro">Hasbro</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/heads-up-for-tails">Hyderabad Persian Cats</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/hearty-dog-food">Hearty</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/himalaya">Himalaya</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/holy-paws">Holy Paws</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="H">
                      <a href="https://headsupfortails.com/collections/hydra">Hydra</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="I">
                      <a href="https://headsupfortails.com/collections/intas">Intas</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="I">
                      <a href="https://headsupfortails.com/collections/intersand">Intersand</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="I">
                      <a href="https://headsupfortails.com/collections/isle-of-dogs">Isle of Dogs</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="J">
                      <a href="https://headsupfortails.com/collections/jerhigh">JerHigh</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="J">
                      <a href="https://headsupfortails.com/collections/joyser">JOYSER</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="J">
                      <a href="https://headsupfortails.com/collections/jw-pet">JW Pet</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="K">
                      <a href="https://headsupfortails.com/collections/kennel-kitchen">Kennel Kitchen</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="K">
                      <a href="https://headsupfortails.com/collections/kittos">Kittos</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="K">
                      <a href="https://headsupfortails.com/collections/kitty-treats">Kitty Treats</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="K">
                      <a href="https://headsupfortails.com/collections/kong">KONG</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="L">
                      <a href="https://headsupfortails.com/collections/lafk9">LAFK9</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="L">
                      <a href="https://headsupfortails.com/collections/little-bigpaw-dog-food-cat-food">Little BigPaw</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="M">
                      <a href="https://headsupfortails.com/collections/mankind">Mankind</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="M">
                      <a href="https://headsupfortails.com/collections/me-o">Me-O</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="M">
                      <a href="https://headsupfortails.com/collections/meowsi">Meowsi</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="M">
                      <a href="https://headsupfortails.com/collections/m-pets">M-Pets</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="M">
                      <a href="https://headsupfortails.com/collections/my-beau">My Beau</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/natural-remedies">Natural Remedies</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/neo-kumfurt">Neo Kumfurt</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nerf">NERF</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nexgard">NexGard</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nurture-pro">Nurture Pro</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nutrapet">Nutrapet</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nutrimeow">NutriMeow</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="N">
                      <a href="https://headsupfortails.com/collections/nutriwag">NutriWag</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="O">
                      <a href="https://headsupfortails.com/collections/opus-pet">Opus Pet</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="O">
                      <a href="https://headsupfortails.com/collections/orijen-dog-food-cat-food">Orijen</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="O">
                      <a href="https://headsupfortails.com/collections/outward-hound">Outward Hound</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="O">
                      <a href="https://headsupfortails.com/collections/oxbow">Oxbow</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/paws-for-earth">Paws For Earth</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/paws-for-greens">Paws For Greens</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/pedigree">Pedigree</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/petcare">PETCARE</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/petkin">Petkin</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/petmate">Petmate</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/petsport">Petsport</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/petstages">Petstages</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/brand-pow">Pow</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/pup-ice">Pup Ice</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/puppia">Puppia</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/purepet">Purepet</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="P">
                      <a href="https://headsupfortails.com/collections/purina">Purina</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="R">
                      <a href="https://headsupfortails.com/collections/rena">Rena</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="R">
                      <a href="https://headsupfortails.com/collections/royal-canin-dog-food-cat-food">Royal Canin</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="R">
                      <a href="https://headsupfortails.com/collections/ruffwear">Ruffwear</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/san-coat">San Coat</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/saras-products">Sara's</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/sava-vet">Savavet</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/savic">Savic</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/schesir">Schesir</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/scientific-remedies">Scientific Remedies</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/sheba">Sheba</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/signature">Signature</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/simple-solution">Simple Solution</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/solano-pet-care">Solano Pet Care</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="S">
                      <a href="https://headsupfortails.com/collections/super">SUPER</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/tlc-products">Tail Lovers Company</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/taste-of-the-wild">Taste Of The Wild</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/temptations">Temptations</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/trimz">Trimz</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/trixie">Trixie</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/tropiclean">TropiClean</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/truelove-products">Truelove</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="T">
                      <a href="https://headsupfortails.com/collections/twistix">Twistix</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="V">
                      <a href="https://headsupfortails.com/collections/vetoquinol">Vetoquinol</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="V">
                      <a href="https://headsupfortails.com/collections/vetrite">VetRite</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="V">
                      <a href="https://headsupfortails.com/collections/virbac">Virbac</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="V">
                      <a href="https://headsupfortails.com/collections/vivaldis">Vivaldis</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="V">
                      <a href="https://headsupfortails.com/collections/vivaldis-rx">Vivaldis RX</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="W">
                      <a href="https://headsupfortails.com/collections/wahl">Wahl</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="W">
                      <a href="https://headsupfortails.com/collections/whiskas">Whiskas</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="Z">
                      <a href="https://headsupfortails.com/collections/zeus">Zeus</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="Z">
                      <a href="https://headsupfortails.com/collections/zippy-paws">Zippy Paws</a>
                    </li>
                  
                    
                    
                    <li class="brand-alpha-list__item" data-letter="Z">
                      <a href="https://headsupfortails.com/collections/zoetis">Zoetis</a>
                    </li>
                  
                
              </ul>
            </div>
            <div class="brand-alpha-index">
              <div class="brand-alpha-index-track"></div>
              <div class="brand-alpha-index-progress"></div>
              <ul>
                
                
                
                
                
                
                
                
                
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="A">A</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="B">B</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="C">C</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="D">D</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="E">E</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="F">F</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="G">G</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="H">H</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="I">I</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="J">J</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="K">K</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="L">L</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="M">M</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="N">N</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="O">O</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="P">P</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="R">R</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="S">S</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="T">T</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="V">V</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="W">W</a></li>
                  
                
                  
                    <li><a href="javascript:void(0)" data-jump-to="Z">Z</a></li>
                  
                
              </ul>
            </div>
          </div> 
        </div>
      </div>

      <div class="wh_mega-column wh_brand-spotlight">
        <div class="wh_mega-menu-group">
          <h4>BRANDS IN SPOTLIGHT</h4>
          <ul class="brand-spotlight-list">
            
            
              <li>
                <a href="https://headsupfortails.com/collections/saras-products">
                  <img src="//headsupfortails.com/cdn/shop/files/Sara_652af80b-5ad5-465f-b902-7eca156b4bd3_small.webp?v=1766491614" alt="Sara's">
                  <span>
                    Sara's<br>
                    <span class="brand-price">Starts at ₹99</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/hearty-dog-food">
                  <img src="//headsupfortails.com/cdn/shop/files/Hearty_02ba5bf2-0fd2-499f-b683-57569eecef34_small.webp?v=1766491645" alt="Hearty">
                  <span>
                    Hearty<br>
                    <span class="brand-price">Starts at ₹65</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/royal-canin-dog-food-cat-food">
                  <img src="//headsupfortails.com/cdn/shop/files/Royal_Canin_823d972d-62f6-414a-b960-522f84442df0_small.webp?v=1766491258" alt="Royal Canin">
                  <span>
                    Royal Canin<br>
                    <span class="brand-price">Flat 15% Off</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/farmina">
                  <img src="//headsupfortails.com/cdn/shop/files/Farmina_894f236e-71e5-4823-ae2d-28bc9701086a_small.webp?v=1766491407" alt="Farmina">
                  <span>
                    Farmina<br>
                    <span class="brand-price">Up To 18% Off</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/pedigree">
                  <img src="//headsupfortails.com/cdn/shop/files/Pedigree_cf0abab1-d15e-4709-aca2-64447098c1db_small.webp?v=1766491306" alt="Pedigree">
                  <span>
                    Pedigree<br>
                    <span class="brand-price">Flat 15% Off</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/meowsi">
                  <img src="//headsupfortails.com/cdn/shop/files/Meowsi_3bcf5f54-5061-4389-9c44-4de78f2f63df_small.webp?v=1766491676" alt="Meowsi">
                  <span>
                    Meowsi<br>
                    <span class="brand-price">Starts at ₹99</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/sheba">
                  <img src="//headsupfortails.com/cdn/shop/files/Sheba_b787d1ef-c44b-4dee-bcbc-09432205be1e_small.webp?v=1766491340" alt="Sheba">
                  <span>
                    Sheba<br>
                    <span class="brand-price">Up To 18% Off</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/whiskas">
                  <img src="//headsupfortails.com/cdn/shop/files/Whiskas_caa5a299-13ca-401a-b922-457ecbb22428_small.webp?v=1766491376" alt="Whiskas">
                  <span>
                    Whiskas<br>
                    <span class="brand-price">Up To 18% Off</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/nutrimeow">
                  <img src="//headsupfortails.com/cdn/shop/files/NutriMeow_small.webp?v=1766491742" alt="NutriMeow">
                  <span>
                    NutriMeow<br>
                    <span class="brand-price">Starts at ₹65</span>
                  </span>
                </a>
              </li>
            
              <li>
                <a href="https://headsupfortails.com/collections/trixie">
                  <img src="//headsupfortails.com/cdn/shop/files/Trixie_9e05d579-3b58-4121-aae1-84ed6f5c515c_small.webp?v=1766491708" alt="Trixie">
                  <span>
                    Trixie<br>
                    <span class="brand-price">Starts at ₹105</span>
                  </span>
                </a>
              </li>
            
          </ul>
        </div>
      </div>

    </div>
  </div>

<script>
  /*\$(document).on('click', '[data-jump-to]', function () {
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
  });*/
</script>

                              <div class="submenuoverlay"></div>
                            </li> 
                            
                            <li class="wh_submenu">
                                <a href="javascript:void(0)">HPC Hub  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.93738 5.27539L8.99988 10.3379L14.0624 5.27539L15.2556 6.46863L8.99988 12.7244L2.74414 6.46863L3.93738 5.27539Z" fill="#21272A"></path>
                                    </svg></a>


                                <div class="wh_mega-menu wh_hpchubs">
                                    <div class="wh_mega-columns">
                                        
                                          
                                          
                                    
                                      <div class="wh_hub_menu">
                                        <a href="https://petadoption.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Adopt_a_Pet.webp?v=1757411589" alt="Find your forever friend and give them a loving home.">

                                          <div class="wh_hubmenuright">
                                            <p class="wh_hub_heading">Adopt a Pet</p>
                                            <p>Find your forever friend and give them a loving home.</p>
                                            <p class="wh_learn">Learn More →</p>
                                          </div>
                                        </a>

                                      </div>
                                   
                                  
                                          
                                          
                                    
                                      <div class="wh_hub_menu">
                                        <a href="https://foundation.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/HPC_Foundation_d4f708b3-22bb-434c-b411-a13529d324da.webp?v=1757411589" alt="Creating a better world for animals in need, one step at a time.">

                                          <div class="wh_hubmenuright">
                                            <p class="wh_hub_heading">HPC Foundation</p>
                                            <p>Creating a better world for animals in need, one step at a time.</p>
                                            <p class="wh_learn">Learn More →</p>
                                          </div>
                                        </a>

                                      </div>
                                   
                                  
                                          
                                          
                                    
                                      <div class="wh_hub_menu">
                                        <a href="https://headsupfortails.com/pages/learn-with-hpc">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Learn_With_HPC_e0fe8df1-9456-47ef-a255-78bec3f3acae.webp?v=1757411589" alt="Expert tips and guides for happy, healthy pets.">

                                          <div class="wh_hubmenuright">
                                            <p class="wh_hub_heading">Learn With HPC</p>
                                            <p>Expert tips and guides for happy, healthy pets.</p>
                                            <p class="wh_learn">Learn More →</p>
                                          </div>
                                        </a>

                                      </div>
                                   
                                  
                                          
                                          
                                    
                                      <div class="wh_hub_menu">
                                        <a href="https://stores.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Store_Spa_Locator.webp?v=1757411589" alt="Discover HPC stores and pet spas near you.">

                                          <div class="wh_hubmenuright">
                                            <p class="wh_hub_heading">Store &amp; Spa Locator</p>
                                            <p>Discover HPC stores and pet spas near you.</p>
                                            <p class="wh_learn">Learn More →</p>
                                          </div>
                                        </a>

                                      </div>
                                   
                                  


                                    </div>
                                </div>
                                            <div class="submenuoverlay"></div>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/pet-spa">HPC Spa <span>NEW</span></a>


                            </li>
                             
                            <li>
                                <a href="https://headsupfortails.com/collections/hpc-outlet">Offer Zone <span>60% Off</span></a>
                            </li>
                            
                            <li>
                                <a href="https://headsupfortails.com/pages/become-a-heads-up-for-tails-franchise">Become a Franchisee</a>
                            </li>

                           
                        </ul>

                    </div>
                    <div class="wh_top_menu_right">
                        <ul>
                            <li>
                                <a href="https://headsupfortails.com/pages/saras">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <rect width="41" height="28" rx="5" fill="#0F2242"></rect>
                                        <path d="M6.45094 20.9997C5.90468 20.9997 5.45169 20.9023 5.09253 20.7074C4.73309 20.5125 4.46502 20.2579 4.28804 19.9439C4.11078 19.63 4.02243 19.2957 4.02243 18.9415C4.02243 18.5616 4.08808 18.1847 4.21965 17.8096C4.35123 17.4352 4.54216 17.1108 4.79273 16.8376C5.04329 16.5642 5.34036 16.3353 5.68448 16.1503C6.02859 15.9655 6.36013 15.8733 6.6788 15.8733C6.92663 15.8733 7.14547 15.9505 7.33531 16.1048C7.52515 16.2592 7.62006 16.3947 7.62006 16.5113C7.62006 16.5973 7.54156 16.6605 7.38482 16.701C6.72175 16.8732 6.15278 17.1946 5.67709 17.6654C5.31273 18.03 5.13083 18.4401 5.13083 18.8958C5.13083 19.2248 5.2572 19.5046 5.51023 19.7351C5.76298 19.9653 6.09944 20.0805 6.5196 20.0805C6.88396 20.0805 7.25434 19.9478 7.63155 19.682C8.00822 19.4162 8.3258 19.0705 8.58403 18.6454C8.84198 18.22 8.97109 17.7645 8.97109 17.2783C8.97109 16.7873 8.86496 16.372 8.65241 16.0328C8.44015 15.6937 8.16414 15.3961 7.82522 15.1405C7.48603 14.8851 7.12167 14.6404 6.73242 14.4074C6.39842 14.2049 6.07072 13.9897 5.74958 13.762C5.42817 13.5342 5.13602 13.2723 4.87287 12.9758C4.60973 12.6796 4.39855 12.3303 4.23908 11.9277C4.0796 11.5253 4 11.0479 4 10.4961C4 9.67596 4.18327 8.92538 4.55037 8.24433C4.91719 7.56356 5.42434 7.01911 6.07209 6.61152C6.71901 6.20393 7.46524 6 8.31049 6C9.04905 6 9.63471 6.18367 10.0675 6.55075C10.4999 6.91783 10.7163 7.48609 10.7163 8.25556C10.7163 8.58486 10.6608 8.92264 10.5494 9.26946C10.4381 9.61628 10.2814 9.90616 10.0789 10.1391C9.85108 10.3923 9.58301 10.5191 9.27445 10.5191C8.9659 10.5191 8.80396 10.4484 8.80396 10.3064C8.80396 10.2557 8.83158 10.1876 8.88739 10.1013C9.09501 9.77751 9.25558 9.43562 9.36937 9.07621C9.48316 8.7168 9.54006 8.39023 9.54006 8.09652C9.54006 7.77762 9.46675 7.50799 9.32013 7.28764C9.17324 7.06756 8.94319 6.95724 8.62944 6.95724C8.17919 6.95724 7.74644 7.10287 7.33175 7.39385C6.91679 7.6851 6.57787 8.0571 6.31472 8.5104C6.05184 8.96343 5.92 9.43315 5.92 9.9193C5.92 10.446 6.03133 10.9001 6.25399 11.2825C6.47666 11.6646 6.76114 12.0076 7.10772 12.3115C7.4543 12.615 7.82522 12.9065 8.21967 13.1849C8.9886 13.7215 9.55784 14.2101 9.92712 14.6508C10.4482 15.2735 10.7089 16.0025 10.7089 16.8379C10.7089 17.3492 10.6014 17.8518 10.3864 18.3453C10.1714 18.8392 9.87159 19.2845 9.48699 19.6823C9.10239 20.0797 8.65077 20.3986 8.13241 20.6392C7.6135 20.8796 7.05328 21 6.45122 21" fill="#F5DBC0"></path>
                                        <path d="M16.7697 20.8204C15.7576 20.8204 15.1883 19.7851 15.062 17.7144C14.8543 18.4184 14.6268 18.9979 14.3789 19.4534C13.9489 20.2332 13.4275 20.623 12.8156 20.623C12.4767 20.623 12.2136 20.5357 12.0262 20.3613C11.8391 20.1864 11.7064 19.9625 11.6276 19.6891C11.5494 19.4156 11.51 19.1372 11.51 18.8536C11.51 18.4688 11.5379 18.0447 11.5934 17.5816C11.649 17.1182 11.739 16.6599 11.8629 16.2069C11.9868 15.7539 12.1526 15.3386 12.3599 14.9614C12.5673 14.5842 12.8241 14.2806 13.1302 14.0499C13.4363 13.8197 13.7968 13.7044 14.2118 13.7044C14.6065 13.7044 14.9454 13.8892 15.2288 14.2588C15.2644 14.112 15.3175 13.9905 15.3883 13.8941C15.5604 13.6664 15.8741 13.5522 16.3293 13.5522C16.648 13.5522 16.8745 13.598 17.0085 13.6891C17.1425 13.7803 17.2098 13.9294 17.2098 14.1372C17.2098 14.2284 17.2022 14.3296 17.1868 14.4411C17.1614 14.608 17.1209 14.965 17.0654 15.5119C16.939 16.7525 16.8758 17.7904 16.8758 18.6256C16.8758 18.7726 16.8821 19.0014 16.8947 19.3129C16.9073 19.6242 16.9768 19.7799 17.1034 19.7799C17.3362 19.7799 17.6699 19.2864 18.1051 18.299C18.4238 17.5698 18.7072 16.8053 18.9553 16.0054C19.0007 15.8639 19.0995 15.7927 19.2513 15.7927C19.3776 15.7927 19.4739 15.836 19.5396 15.9219C19.5801 15.9775 19.6003 16.0407 19.6003 16.1116C19.6003 16.1927 19.4485 16.6687 19.1449 17.5394C18.3809 19.7268 17.589 20.8204 16.7694 20.8204M13.43 19.2637C13.5616 19.2637 13.7208 19.0715 13.9082 18.6864C14.0953 18.3015 14.2788 17.8498 14.4585 17.3309C14.638 16.8119 14.7898 16.3295 14.914 15.8842C15.0379 15.4385 15.1049 15.1347 15.115 14.9726C15.0795 14.9119 15.0212 14.8549 14.9405 14.8016C14.8595 14.7485 14.7736 14.7216 14.6826 14.7216C14.232 14.7216 13.8652 15.1799 13.5821 16.0963C13.3291 16.9164 13.2027 17.8102 13.2027 18.7773C13.2027 19.1014 13.2787 19.2634 13.4306 19.2634" fill="#F5DBC0"></path>
                                        <path d="M21.9037 20.8203C21.3117 20.8203 20.8678 20.5964 20.5718 20.1483C20.2758 19.7002 20.1278 19.084 20.1278 18.299C20.1278 17.8738 20.1809 17.3496 20.2873 16.7269C20.3934 16.1042 20.5075 15.5904 20.629 15.185C20.3759 15.1143 20.1407 15.0232 19.9232 14.9115C19.8067 15.4228 19.6904 15.866 19.5742 16.2405C19.5285 16.3875 19.4322 16.4608 19.2856 16.4608C19.1592 16.4608 19.0629 16.4151 18.9973 16.324C18.9568 16.2684 18.9365 16.2076 18.9365 16.1417C18.9365 16.1012 18.9442 16.0554 18.9593 16.0048C19.096 15.6049 19.2098 15.0963 19.3009 14.4782C18.9519 14.1593 18.7773 13.772 18.7773 13.3162V13.0124C18.7773 12.7389 18.8433 12.5604 18.9746 12.4769C19.1061 12.3934 19.296 12.3516 19.5438 12.3516C19.645 12.3516 19.7487 12.3606 19.8548 12.3781C19.961 12.3959 20.0485 12.4351 20.1166 12.4958C20.1847 12.5566 20.2192 12.6502 20.2192 12.7769C20.2192 13.1974 20.1735 13.6326 20.0824 14.0832C20.3655 14.4122 20.8286 14.6452 21.4712 14.782C21.8405 14.8579 22.1088 14.9643 22.2757 15.1009C22.387 15.1918 22.4425 15.3489 22.4425 15.5718C22.4425 15.7387 22.4045 15.9947 22.3287 16.3388C22.0908 17.4476 21.972 18.3512 21.972 19.0501C21.972 19.5362 22.0607 19.779 22.2377 19.779C22.4702 19.779 22.8042 19.2855 23.2394 18.2981C23.5581 17.5689 23.839 16.8046 24.0819 16.0045C24.1224 15.863 24.2236 15.7921 24.3855 15.7921C24.507 15.7921 24.6005 15.8354 24.6664 15.9213C24.7069 15.9821 24.7272 16.0478 24.7272 16.1187C24.7272 16.1945 24.5781 16.6681 24.2794 17.5388C23.5154 19.7259 22.7237 20.8198 21.9039 20.8198" fill="#F5DBC0"></path>
                                        <path d="M28.9203 20.8204C27.9082 20.8204 27.339 19.7851 27.2126 17.7144C27.005 18.4184 26.7774 18.9979 26.5296 19.4534C26.0996 20.2332 25.5782 20.623 24.9663 20.623C24.6273 20.623 24.3642 20.5357 24.1768 20.3613C23.9897 20.1864 23.857 19.9625 23.7783 19.6891C23.7 19.4156 23.6606 19.1372 23.6606 18.8536C23.6606 18.4688 23.6885 18.0447 23.7441 17.5816C23.7996 17.1182 23.8896 16.6599 24.0135 16.2069C24.1374 15.7539 24.3032 15.3386 24.5105 14.9614C24.7179 14.5842 24.9747 14.2806 25.2808 14.0499C25.5869 13.8197 25.9475 13.7044 26.3624 13.7044C26.7571 13.7044 27.0961 13.8892 27.3795 14.2588C27.415 14.112 27.4681 13.9905 27.5389 13.8941C27.711 13.6664 28.0247 13.5522 28.4802 13.5522C28.7989 13.5522 29.0254 13.598 29.1594 13.6891C29.2934 13.7803 29.3607 13.9294 29.3607 14.1372C29.3607 14.2284 29.3531 14.3296 29.3378 14.4411C29.3123 14.608 29.2718 14.965 29.2163 15.5119C29.0899 16.7525 29.0267 17.7904 29.0267 18.6256C29.0267 18.7726 29.033 19.0014 29.0456 19.3129C29.0582 19.6242 29.1277 19.7799 29.2543 19.7799C29.4871 19.7799 29.8208 19.2864 30.256 18.299C30.5747 17.5698 30.8581 16.8053 31.1062 16.0054C31.1516 15.8639 31.2504 15.7927 31.4022 15.7927C31.5286 15.7927 31.6248 15.836 31.6905 15.9219C31.731 15.9775 31.7512 16.0407 31.7512 16.1116C31.7512 16.1927 31.5994 16.6687 31.2958 17.5394C30.5318 19.7268 29.7399 20.8204 28.9203 20.8204ZM25.5809 19.2637C25.7125 19.2637 25.8717 19.0715 26.0591 18.6864C26.2462 18.3015 26.4297 17.8498 26.6094 17.3309C26.7889 16.8119 26.9407 16.3295 27.0649 15.8842C27.1888 15.4385 27.2558 15.1347 27.2659 14.9726C27.2304 14.9119 27.1721 14.8549 27.0914 14.8016C27.0104 14.7485 26.9246 14.7216 26.8335 14.7216C26.3829 14.7216 26.0161 15.1799 25.733 16.0963C25.48 16.9164 25.3536 17.8102 25.3536 18.7773C25.3536 19.1014 25.4296 19.2634 25.5815 19.2634" fill="#F5DBC0"></path>
                                        <path d="M31.6373 13.2101C31.5208 13.2101 31.4272 13.1797 31.3564 13.1189C31.3159 13.0836 31.2957 13.0406 31.2957 12.9897C31.2957 12.9443 31.311 12.8988 31.3411 12.8531C31.4322 12.7162 31.5284 12.5443 31.6294 12.3366C31.8824 11.8151 32.0091 11.3317 32.0091 10.8858C32.0091 10.7845 32.0039 10.7112 31.9937 10.6657C31.9735 10.585 31.9177 10.5365 31.8266 10.5215C31.4929 10.4757 31.3257 10.2302 31.3257 9.78457C31.3257 9.50126 31.3725 9.2872 31.4661 9.14267C31.5596 8.99841 31.6846 8.90342 31.8416 8.85798C31.9987 8.81227 32.1707 8.78955 32.3578 8.78955C32.7019 8.78955 32.9309 8.88563 33.0447 9.07806C33.1588 9.2705 33.2156 9.54642 33.2156 9.90583C33.2156 10.1741 33.1689 10.4944 33.0753 10.8666C32.9815 11.2389 32.859 11.6022 32.7071 11.9566C32.5553 12.3111 32.3857 12.6087 32.1986 12.849C32.0115 13.0893 31.8241 13.2098 31.637 13.2098" fill="#F5DBC0"></path>
                                        <path d="M34.4557 20.95C34.1318 20.95 33.8599 20.8386 33.64 20.6158C33.4198 20.393 33.3098 20.1121 33.3098 19.7727C33.3098 19.2411 33.5475 18.7829 34.0232 18.398L34.2584 18.2157C34.1523 18.0082 34.0358 17.8007 33.9094 17.593C33.7423 17.3097 33.5817 17.0209 33.4274 16.7274C33.2731 16.4337 33.1454 16.14 33.0439 15.8466C32.9427 15.5528 32.8921 15.2591 32.8921 14.9657C32.8921 14.2668 33.083 13.7454 33.4652 13.4013C33.847 13.0569 34.2937 12.8848 34.8047 12.8848C34.8958 12.8848 34.997 12.8938 35.1083 12.9113C35.2197 12.9291 35.3157 12.9617 35.3966 13.0099C35.4776 13.058 35.5181 13.13 35.5181 13.2264C35.5181 13.444 35.3436 13.5683 34.9945 13.5984C34.5544 13.634 34.3342 13.8365 34.3342 14.2061C34.3342 14.54 34.4012 14.8795 34.5353 15.2238C34.6693 15.5682 34.8277 15.9226 35.0096 16.287C35.1816 16.6209 35.3408 16.968 35.4877 17.3274C35.6141 17.2212 35.7408 17.1098 35.8674 16.9935C36.2416 16.6439 36.5226 16.1759 36.7097 15.5884L36.8007 15.2846C36.8412 15.1431 36.9424 15.0722 37.1044 15.0722C37.2308 15.0722 37.3243 15.1151 37.385 15.2014C37.4255 15.2621 37.4458 15.3278 37.4458 15.3987C37.4458 15.4442 37.4332 15.5077 37.4077 15.5884C37.1397 16.4088 36.7802 17.0441 36.33 17.4947C36.1276 17.6973 35.9279 17.882 35.7304 18.049C35.8567 18.4845 35.9199 18.9222 35.9199 19.3629C35.9199 19.8086 35.7908 20.1844 35.5329 20.4907C35.2746 20.797 34.9155 20.9503 34.4551 20.9503M34.4931 20.3122C34.7057 20.3122 34.8118 20.1603 34.8118 19.8567C34.8118 19.5529 34.741 19.2365 34.5993 18.9074C34.311 19.1656 34.1668 19.4617 34.1668 19.796C34.1668 19.9227 34.1972 20.0404 34.2579 20.1491C34.3186 20.258 34.3968 20.3122 34.4931 20.3122Z" fill="#F5DBC0"></path>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/hearty">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <rect width="41" height="28" rx="5" fill="#86081A"></rect>
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.2621 19.5881L10.3339 19.5838L10.4079 19.5758L10.4834 19.5643L10.5617 19.5491L10.6421 19.5303L10.7248 19.5071L10.8103 19.4811L10.8972 19.4514L10.9863 19.4182L11.0775 19.3813L11.1709 19.3408L11.1788 19.3364L11.2363 19.3025L11.2909 19.2656L11.3419 19.2287L11.3908 19.1896L11.4353 19.1491L11.477 19.1079L11.5136 19.0667L11.5467 19.0269L11.5776 18.9871L11.6049 18.9488L11.6286 18.9105L11.6487 18.8729L11.6652 18.836L11.6789 18.7998L11.6889 18.7651L11.6939 18.7347V18.7253L11.6961 18.7V18.6892L11.6932 18.6653L11.6918 18.6552L11.6875 18.6371L11.6832 18.6255V18.6234L11.6753 18.6082L11.6688 18.5981L11.6674 18.5959L11.6573 18.5829L11.6494 18.5735L11.6429 18.5684L11.6307 18.559L11.6207 18.5525L11.6171 18.5503L11.602 18.5438L11.5905 18.5402H11.5883L11.5711 18.5359L11.5603 18.5337L11.5402 18.5322H11.5287L11.5172 18.5351L11.5057 18.5388L11.4964 18.5431L11.4267 18.5872L11.3592 18.6277L11.2938 18.6646L11.2313 18.6986L11.1709 18.729L11.1134 18.7557L11.0574 18.7796L11.005 18.7998L10.9547 18.8165L10.9072 18.8302L10.862 18.8411L10.8196 18.8483L10.7794 18.8526L10.7427 18.8541L10.7011 18.8526L10.6623 18.8483L10.6256 18.8418L10.5926 18.8324L10.5624 18.8208L10.5344 18.8063L10.5085 18.7897L10.4848 18.7709L10.4632 18.7499L10.4431 18.7253L10.4252 18.6979L10.4086 18.6668L10.3921 18.6284L10.377 18.5865L10.3641 18.5409L10.3526 18.4918L10.344 18.439L10.3368 18.3825L10.3325 18.3225L10.3296 18.2589V18.1916L10.331 18.1215L10.3354 18.047L10.3433 17.9407L10.3548 17.8315L10.3691 17.7194L10.3857 17.6037L10.4058 17.4858L10.428 17.3643L10.4532 17.2399L10.4805 17.1126L10.515 16.9636L10.5523 16.8125L10.5926 16.6599L10.6357 16.5037L10.6809 16.346L10.7298 16.1862L10.7801 16.0235L10.8541 15.7957L10.9281 15.5715L11.0028 15.3509L11.0782 15.1339L11.1544 14.9199L11.2083 14.7694L11.2614 14.6233L11.3139 14.4802L11.3656 14.3406L11.4166 14.2046L11.4669 14.0723L11.5158 13.9443L11.5488 13.8568L11.5819 13.7729L11.6128 13.6919L11.6422 13.6152L11.6702 13.5414L11.6961 13.4706L11.7205 13.404L11.7442 13.3404L11.7658 13.2804L11.7859 13.2247L11.8175 13.1401L11.8506 13.0526L11.8858 12.9622L11.9231 12.8681L11.9619 12.7712L12.0036 12.6714L12.0474 12.568L12.0927 12.461L12.1861 12.2426L12.2809 12.0191L12.3765 11.7913L12.4735 11.5577L12.6028 11.2438L12.7285 10.93L12.8499 10.6154L12.9074 10.4592L12.9635 10.3066L13.0173 10.1561L13.0676 10.0086L13.1172 9.86323L13.1639 9.71859L13.1876 9.62819L13.207 9.53924L13.2228 9.44956L13.2336 9.35916L13.2379 9.29769V9.23767L13.2336 9.17764L13.2242 9.12051L13.2106 9.0641L13.1919 9.00986L13.1718 8.9643L13.1474 8.92018L13.1186 8.87896L13.0856 8.84063L13.0489 8.80591L13.0087 8.77337L12.9656 8.74444L12.9275 8.72275L12.8859 8.70394L12.8413 8.68803L12.7939 8.67429L12.7429 8.66272L12.689 8.6526L12.6315 8.64464L12.5719 8.63813L12.5072 8.63452H12.439L12.3714 8.63596L12.3054 8.64247L12.2414 8.6526L12.1782 8.66634L12.1164 8.68442L12.056 8.70539L11.9979 8.73143L11.9418 8.76035L11.8728 8.80085L11.806 8.84497L11.7421 8.89198L11.6789 8.94188L11.6192 8.99467L11.5618 9.05108L11.5064 9.10966L11.4439 9.18198L11.3843 9.25719L11.3268 9.33674L11.2715 9.41919L11.2191 9.50525L11.1702 9.5942L11.0998 9.72944L11.0344 9.8654L10.9726 10.0021L10.9151 10.1388L10.862 10.2646L10.8081 10.3955L10.7521 10.5308L10.696 10.6711L10.64 10.815L10.5825 10.9647L10.4697 11.2677L10.3583 11.5729L10.2499 11.8817L10.1443 12.1905L10.0422 12.4957L9.94309 12.7987L9.89423 12.9477L9.84753 13.0931L9.80299 13.2348L9.76132 13.3729L9.72108 13.5067L9.71103 13.5414L9.69809 13.5328L9.59895 13.472L9.49693 13.4142L9.39131 13.3592L9.28211 13.3071L9.16931 13.2579L9.05292 13.2117L8.91498 13.161L8.7756 13.114L8.63263 13.0706L8.48894 13.0301L8.34238 12.9932L8.19438 12.96L8.04494 12.9303L7.89478 12.9043L7.74391 12.8812L7.59232 12.8624L7.44 12.8472L7.28697 12.8349L7.10521 12.824L6.92487 12.8153L6.74742 12.8088L6.5714 12.8052H6.49812L6.51967 12.7423L6.57643 12.5883L6.63462 12.4386L6.69569 12.2925L6.75891 12.15L6.82429 12.0111L6.90548 11.8491L6.98738 11.6915L7.06857 11.5374L7.15119 11.3877L7.23381 11.2438L7.31643 11.1021L7.39905 10.9639L7.48239 10.8294L7.56501 10.7L7.64835 10.5727L7.71661 10.4678L7.7827 10.3651L7.84593 10.2661L7.90628 10.1684L7.96375 10.0737L8.0162 9.98401L8.0514 9.93411L8.08589 9.8777L8.1175 9.81912L8.14624 9.75765L8.1721 9.69401L8.19438 9.62819L8.21377 9.56021L8.22958 9.49006L8.24251 9.41919L8.25185 9.34976L8.2576 9.28178L8.25976 9.21525L8.2576 9.15016L8.25185 9.08652L8.24251 9.0236L8.22886 8.96285L8.21377 8.90933L8.19366 8.85726L8.16995 8.80808L8.14193 8.7618L8.1096 8.71913L8.07368 8.67863L8.03344 8.64175L7.98962 8.60776L7.9422 8.57666L7.90197 8.55569L7.8603 8.53761L7.81647 8.52314L7.77049 8.5123L7.72307 8.50434L7.67278 8.5H7.59519L7.53412 8.50362L7.47018 8.51085L7.40336 8.52242L7.33655 8.53761L7.32721 8.5405L7.26398 8.56437L7.20076 8.59402L7.13825 8.62801L7.07719 8.66634L7.01755 8.71045L6.96008 8.75818L6.8947 8.81821L6.83004 8.88185L6.76682 8.94911L6.70503 9.01998L6.64396 9.09447L6.54913 9.22176L6.45573 9.35265L6.36376 9.48572L6.27396 9.62241L6.18487 9.76343L6.09794 9.90735L6.01244 10.0549L5.89533 10.2646L5.78254 10.4751L5.67333 10.687L5.56916 10.8989L5.46858 11.1122L5.37158 11.3255L5.2789 11.5382L5.19125 11.7501L5.10863 11.9605L5.0296 12.1688L4.97572 12.3163L4.92471 12.461L4.87585 12.602L4.82844 12.7409L4.78461 12.8761L4.74294 13.0084L4.7142 13.101L4.66176 13.1169L4.56979 13.1473L4.47783 13.182L4.38587 13.2196L4.29319 13.2608L4.20123 13.3057L4.1107 13.3549L4.02233 13.4076L3.93612 13.4633L3.85206 13.5226L3.78381 13.5754L3.71915 13.6297L3.65664 13.6861L3.59701 13.7454L3.54097 13.8069L3.48853 13.8705L3.45045 13.9204L3.41596 13.9732L3.38507 14.0267L3.3592 14.0809L3.3355 14.1366L3.3161 14.1938L3.30101 14.2523L3.28951 14.3088L3.27299 14.3782L3.26006 14.4519L3.25287 14.5272L3.25 14.6024L3.25216 14.6631L3.25862 14.7224L3.27012 14.7788L3.2852 14.8331L3.30532 14.8859L3.324 14.9228L3.34627 14.9575L3.37142 14.9886L3.40016 15.0168L3.43177 15.0428L3.46625 15.0652L3.50289 15.0833L3.5381 15.0963L3.57258 15.1057L3.58121 15.1079L3.61785 15.113L3.65952 15.1144L3.70334 15.113L3.7486 15.1072L3.79602 15.0985L3.84272 15.0869L3.85422 15.0833H3.85494L3.96989 15.0312L4.08771 14.9806L4.20841 14.93L4.33342 14.8794L4.46274 14.8295L4.59494 14.7803L4.73144 14.7311L4.87082 14.6819L5.01523 14.6335L5.16252 14.585L5.34859 14.5272L5.53611 14.4729L5.72506 14.423L5.91473 14.376L6.10584 14.3333L6.29767 14.295L6.49093 14.2603L6.68635 14.2292L6.83363 14.209L6.9802 14.1923L7.12748 14.1793L7.27404 14.1692L7.42061 14.1619L7.56573 14.159H7.72954L7.89191 14.1634L8.05428 14.1728L8.21593 14.1865L8.33016 14.2003L8.44224 14.2169L8.55217 14.2372L8.66065 14.261L8.76626 14.2885L8.87044 14.3196L8.97246 14.3536L9.07304 14.3919L9.17147 14.4331L9.26846 14.4787L9.3633 14.5279L9.45669 14.5792L9.50411 14.6082L9.50052 14.6219L9.484 14.6906L9.46675 14.7636L9.44879 14.8403L9.43011 14.9206L9.41071 15.0045L9.3906 15.0913L9.36976 15.1831L9.34749 15.2786L9.32522 15.3776L9.30223 15.4803L9.26056 15.6749L9.22104 15.873L9.1844 16.0741L9.15063 16.2788L9.11974 16.487L9.09172 16.6989L9.07089 16.8819L9.05364 17.0634L9.04071 17.2435L9.03209 17.4221L9.02778 17.5986V17.7736L9.03065 17.9479L9.03496 18.0571L9.04287 18.1634L9.05364 18.2661L9.06729 18.3666L9.08382 18.4643L9.10393 18.5583L9.12693 18.6501L9.15351 18.7384L9.18296 18.823L9.2153 18.9054L9.25122 18.985L9.28498 19.0501L9.32234 19.1115L9.36258 19.1694L9.40497 19.2236L9.45166 19.275L9.50124 19.3227L9.55369 19.3668L9.60901 19.4073L9.6672 19.4442L9.72827 19.4775L9.79221 19.5071L9.85975 19.5332L9.92944 19.5556L9.98978 19.5708L10.053 19.5816L10.1177 19.5888L10.1859 19.5917H10.2549L10.2621 19.5881ZM30.5389 21.9928L30.6589 21.9776L30.7753 21.9588L30.8917 21.9364L31.0052 21.9096L31.1173 21.8792L31.2286 21.8445L31.3378 21.8062L31.4463 21.7635L31.5526 21.7172L31.6583 21.6666L31.7624 21.6124L31.8652 21.5545L31.9658 21.4923L32.0656 21.4258L32.164 21.3556L32.261 21.2811L32.3566 21.203L32.45 21.1213L32.552 21.0273L32.6512 20.9318L32.746 20.8349L32.8372 20.7366L32.9249 20.6368L33.0089 20.5348L33.088 20.4321L33.1641 20.328L33.236 20.2224L33.3042 20.1153L33.3682 20.0069L33.4285 19.8969L33.4853 19.7863L33.5377 19.6742L33.5808 19.5737L33.6879 19.6214L33.8474 19.6901L34.0069 19.7545L34.1656 19.8145L34.3237 19.8709L34.481 19.923L34.6154 19.9642L34.749 20.0018L34.8819 20.0351L35.0134 20.0647L35.1442 20.0907L35.2749 20.1124L35.4035 20.1312L35.5221 20.1435L35.6399 20.1529L35.757 20.158H35.9294L36.0422 20.1529L36.1536 20.1435L36.2635 20.1312L36.3648 20.1146L36.464 20.0944L36.561 20.0705L36.6551 20.043L36.7463 20.0119L36.8347 19.9772L36.9223 19.9382L37.0071 19.8948L37.0682 19.8579L37.1278 19.8167L37.1875 19.7725L37.2464 19.7241L37.3038 19.672L37.3613 19.6163L37.4166 19.5585L37.4684 19.4984L37.5165 19.4377L37.5618 19.3755L37.602 19.3119L37.6386 19.2468L37.6659 19.1904L37.6896 19.1332L37.7105 19.0754L37.7263 19.0168L37.7378 18.9582L37.7457 18.8996L37.75 18.8396V18.7861L37.7443 18.7333L37.7342 18.6812L37.7205 18.6306L37.7011 18.5807L37.6774 18.533L37.6501 18.486L37.62 18.4426L37.6121 18.4339L37.6027 18.4259L37.5927 18.4194L37.5819 18.4151L37.5704 18.4122H37.5589L37.5474 18.4129L37.5359 18.4158L37.5251 18.4216L37.5151 18.4281L37.5072 18.4368L37.5 18.4462L37.4949 18.457L37.4914 18.4686V18.4751L37.482 18.5438L37.4705 18.6067L37.4554 18.6668L37.4382 18.7246L37.4174 18.7789L37.3936 18.8309L37.3678 18.8794L37.3383 18.9249L37.3053 18.9691L37.2701 19.0096L37.2262 19.0537L37.1788 19.0956L37.1285 19.1354L37.0739 19.173L37.015 19.2084L36.9518 19.2424L36.8857 19.2743L36.8153 19.3039L36.7427 19.3307L36.6766 19.3473L36.6055 19.3618L36.5315 19.3733L36.4553 19.3827L36.3763 19.3885L36.2944 19.3921H36.2104L36.1227 19.39L36.0329 19.3849L35.9402 19.3777L35.8454 19.3661L35.747 19.3524L35.6464 19.3357L35.5436 19.3169L35.4459 19.2959L35.3453 19.2714L35.2448 19.2439L35.1427 19.2121L35.0386 19.1766L34.9337 19.1368L34.8259 19.0942L34.7174 19.0486L34.6075 18.9987L34.4961 18.9445L34.3826 18.8873L34.2677 18.8266L34.1513 18.7615L34.0327 18.6928L33.9623 18.6509L33.9803 18.5966L34.0169 18.4845L34.0543 18.3674L34.0924 18.2473L34.1312 18.1229L34.1714 17.9949L34.2116 17.864L34.2533 17.7288L34.295 17.5906L34.3582 17.378L34.4214 17.1611L34.4825 16.9405L34.5436 16.7148L34.6046 16.4856L34.665 16.252L34.7224 16.0148L34.7785 15.7754L34.8324 15.5331L34.8834 15.2887L34.9322 15.0428L34.9789 14.7933L35.022 14.5431L35.0608 14.2943L35.096 14.0462L35.1262 13.7989L35.1528 13.553L35.1751 13.3086V13.297V13.2934L35.1679 13.2355L35.1578 13.1777L35.1427 13.1227L35.1241 13.0699L35.1018 13.0193L35.0759 12.9716L35.0457 12.9267L35.012 12.8855L34.9739 12.8464L34.9322 12.8117L34.8848 12.7785L34.8352 12.7495L34.7835 12.7257L34.7296 12.7054L34.6736 12.6902L34.6161 12.6787L34.5558 12.6721L34.4961 12.67H34.4523L34.4092 12.6736L34.3589 12.6779L34.3065 12.6873L34.2547 12.7011L34.2044 12.7199L34.1549 12.7423L34.106 12.7691L34.0586 12.8002L34.0119 12.8349L33.9659 12.8739L33.9221 12.9159L33.9156 12.9224L33.8617 12.9889L33.8093 13.0591L33.7597 13.1336L33.713 13.2095L33.6692 13.289L33.6282 13.3722L33.5902 13.4583L33.5557 13.5465L33.5234 13.6376L33.4838 13.7569L33.4443 13.8792L33.4041 14.005L33.3639 14.1337L33.3229 14.2668L33.2812 14.4035L33.2396 14.5438L33.2209 14.6125L33.1986 14.679L33.172 14.7448L33.1397 14.8114L33.1038 14.8786L33.0635 14.9444L32.9701 15.0725L32.8724 15.199L32.7726 15.3241L32.6684 15.4463L32.5613 15.5664L32.4521 15.6836L32.3552 15.7812L32.2546 15.8788L32.1504 15.9743L32.0441 16.0676L31.9341 16.1594L31.8213 16.2491L31.7057 16.3366L31.5907 16.4154L31.5397 16.4487L31.4887 16.4776L31.4363 16.5022L31.4075 16.5131L31.3809 16.521L31.3558 16.5254L31.3321 16.5275H31.312L31.3055 16.5261H31.3041L31.3026 16.5246L31.3005 16.5217L31.2969 16.5145L31.2926 16.5022L31.289 16.482L31.2796 16.427L31.2746 16.3728V16.3171L31.2775 16.2592L31.2839 16.1999L31.2954 16.1377L31.3163 16.0423L31.3385 15.949L31.3615 15.8593L31.3852 15.7725L31.4463 15.5664L31.511 15.3603L31.5807 15.1556L31.6547 14.9502L31.7337 14.7448L31.7775 14.6291L31.8178 14.5113L31.8551 14.3919L31.8882 14.2711L31.9176 14.1489L31.9442 14.0253L31.9672 13.8994L31.9866 13.7736L32.0017 13.6485L32.0096 13.6L32.0153 13.5479L32.0168 13.498L32.0153 13.4489L32.0089 13.4004L31.9988 13.3549L31.9851 13.31L31.9665 13.2681L31.9442 13.2276L31.9176 13.1892L31.8874 13.1538L31.8544 13.1205L31.817 13.0894L31.7768 13.0612L31.733 13.0352L31.6856 13.0113L31.6345 12.9896L31.5749 12.9708L31.5167 12.9571L31.4592 12.947L31.4018 12.9426H31.3464L31.2918 12.947L31.238 12.9556L31.1848 12.9687L31.1316 12.986L31.0799 13.0077L31.0296 13.033L30.9793 13.0627L30.9305 13.0974L30.883 13.1357L30.8378 13.1762L30.8299 13.1849L30.8263 13.1892L30.7487 13.3013L30.6725 13.417L30.5985 13.5357L30.5253 13.6579L30.4541 13.7837L30.3837 13.9124L30.3162 14.0448L30.2508 14.1793L30.189 14.3145L30.1315 14.4505L30.0769 14.5879L30.0267 14.7253L29.98 14.8634L29.9368 15.003L29.9031 15.1252L29.8729 15.2475L29.8463 15.369L29.8241 15.4912L29.8054 15.612L29.7917 15.7327L29.7802 15.8535L29.7738 15.9736L29.7716 16.0495V16.124L29.7738 16.1717L29.6588 16.3352L29.528 16.516L29.3944 16.696L29.2586 16.8747L29.1192 17.0526L29.0144 17.182L28.9087 17.3079L28.8031 17.4301L28.6968 17.5487L28.5905 17.6637L28.4834 17.7743L28.3792 17.8785L28.311 17.9291L28.2406 17.9768L28.1702 18.0188L28.1292 18.0397L28.0861 18.0578L28.0409 18.0745L27.9949 18.0875L27.9453 18.0983L27.9144 18.1041L27.89 18.107H27.8699L27.8533 18.1041L27.839 18.0998L27.8275 18.0947L27.8181 18.0875L27.8095 18.0788L27.8009 18.0651L27.7872 18.039L27.775 18.0108L27.7643 17.9783L27.7542 17.9421L27.7463 17.9045L27.7405 17.8626L27.7362 17.8156L27.729 17.7288L27.7233 17.6405L27.7211 17.548V17.4525L27.724 17.3534L27.7298 17.2507L27.7377 17.1444L27.7484 17.0345L27.7671 16.8841L27.788 16.7315L27.8131 16.5767L27.8418 16.4183L27.8727 16.2585L27.9079 16.0965L27.9532 15.8991L28.0028 15.6995L28.0552 15.497L28.1113 15.293L28.1709 15.0869L28.2327 14.8815L28.2945 14.6805L28.3584 14.483L28.4231 14.29L28.4892 14.1005L28.5438 13.9464L28.5991 13.7967L28.6544 13.6506L28.709 13.5089L28.7643 13.3708L28.8189 13.2377L28.8592 13.1415L28.8994 13.0489L28.9396 12.9607L28.9784 12.8761L29.0172 12.7958L29.0553 12.7192L29.0927 12.6468L29.1135 12.6071H29.1286H29.1631H29.181L29.2033 12.6092L29.4562 12.6222L29.7199 12.6345L29.9009 12.6411L29.9649 12.6396L30.0259 12.6353L30.0848 12.628L30.1409 12.6179L30.1948 12.6042L30.2458 12.5875L30.3054 12.5637L30.3636 12.5362L30.4182 12.5044L30.4692 12.4689L30.5174 12.4284L30.5626 12.3843L30.5978 12.3424L30.6287 12.299L30.656 12.2534L30.6783 12.2042L30.697 12.1536L30.7113 12.1008L30.7214 12.048L30.7279 12.0039L30.7293 11.9612L30.7279 11.9244V11.9142L30.7214 11.8824L30.7185 11.8737L30.7092 11.8441L30.7063 11.8347L30.6934 11.8072L30.6883 11.7985L30.6718 11.7732L30.6654 11.7645L30.6452 11.7421L30.6388 11.7356L30.6151 11.7146L30.6072 11.7088L30.5763 11.6886L30.5274 11.6626L30.4764 11.6401L30.4225 11.6213L30.3665 11.6047L30.3083 11.591L30.2465 11.5808L30.1833 11.5743L30.0848 11.5671L29.9864 11.5628H29.8894L29.8154 11.5635L29.7436 11.5671L29.684 11.57L29.6293 11.5729L29.5791 11.5751L29.5388 11.5765L29.5553 11.544L29.6265 11.4087L29.7005 11.2756L29.7781 11.1447L29.8578 11.0131L29.9361 10.8779L30.013 10.7383L30.0877 10.5973L30.0913 10.5886L30.1351 10.4707L30.1538 10.4143L30.1775 10.3543L30.1969 10.3015L30.2156 10.2436L30.2307 10.1836L30.2443 10.1214L30.2566 10.0542L30.2602 10.0035V9.9558L30.2551 9.9088L30.2458 9.86323L30.2321 9.81912L30.2142 9.77717L30.1926 9.73812L30.1667 9.69979L30.1373 9.66508L30.1028 9.63181L30.0647 9.60144L30.0245 9.57468L29.9828 9.55298L29.9383 9.53418L29.8909 9.52044L29.842 9.51248L29.7932 9.50814H29.7227L29.684 9.51104L29.6459 9.5161L29.5783 9.52839L29.5122 9.54575L29.449 9.56672L29.3872 9.59276L29.3269 9.62241L29.2565 9.66435L29.1875 9.70992L29.1207 9.76126L29.0575 9.8155L29.0496 9.82274L28.9317 9.95653L28.8168 10.0925L28.7054 10.2313L28.5977 10.3716L28.4935 10.5134L28.3922 10.658L28.3175 10.7701L28.2435 10.8858L28.1695 11.0059L28.0955 11.1303L28.0215 11.2583L27.9475 11.3914L27.8735 11.528L27.8138 11.6401L27.5444 11.7125L27.4596 11.7349L27.3727 11.7587L27.2829 11.7841L27.1909 11.8115L27.0674 11.8506L26.9474 11.8933L26.8295 11.9381L26.7591 11.9678L26.6909 11.9996L26.6262 12.035L26.5644 12.0726L26.5106 12.1095L26.484 12.1232L26.456 12.142L26.4488 12.1471L26.4265 12.1659L26.42 12.1724L26.3999 12.1948L26.3942 12.2013L26.374 12.2288L26.3561 12.2592L26.3525 12.2672L26.3396 12.2968L26.3295 12.3243L26.3266 12.3337L26.3223 12.3561L26.3209 12.3655L26.3195 12.3843V12.3959L26.3202 12.4002L26.323 12.4169L26.3259 12.4284L26.3288 12.4349L26.3353 12.4487L26.341 12.4595L26.3467 12.4668L26.3618 12.4848L26.3697 12.4928L26.3863 12.5065L26.3963 12.513H26.3978L26.415 12.5239L26.4258 12.529H26.4287L26.4466 12.5355L26.4581 12.5384H26.461L26.4804 12.5405H26.4926L26.5415 12.5376H26.5501L26.5953 12.5275L26.6866 12.5203L26.7793 12.5138L26.8669 12.5087L26.951 12.5051L27.0307 12.5029H27.1083L27.2204 12.5022L27.3296 12.5L27.4201 12.4964L27.3684 12.6186L27.275 12.8501L27.1852 13.0836L27.0982 13.3201L27.0149 13.5588L26.9352 13.8003L26.9079 13.8857L26.8892 13.9472L26.8159 13.9963L26.7211 14.0643L26.6269 14.1366L26.535 14.2111L26.3999 14.3203L26.2641 14.4245L26.1865 14.4809V14.4729L26.1837 14.4375L26.1851 14.4006L26.1894 14.3601L26.1959 14.3182L26.2146 14.2285L26.2383 14.1374L26.2469 14.1026L26.2548 14.0701L26.2605 14.0412L26.2641 14.0144L26.2656 13.9956L26.2893 13.7671L26.2965 13.6861L26.3 13.6029L26.3015 13.5183L26.2993 13.4351L26.2921 13.3527L26.2807 13.271L26.2641 13.19L26.2498 13.1451L26.2332 13.1032L26.2138 13.0648L26.1916 13.0301L26.1679 13.0027L26.1614 12.9954L26.1384 12.9744L26.1319 12.9687L26.1075 12.9513L26.0982 12.9455L26.0709 12.9318L26.0622 12.9282L26.0328 12.918L26.0249 12.9151L25.9846 12.9065L25.9408 12.9L25.897 12.8985H25.8467L25.7943 12.905L25.7411 12.9151L25.6879 12.9296L25.6175 12.9528L25.5471 12.9795L25.476 13.0106L25.4056 13.046L25.3344 13.0844L25.2662 13.1249L25.2023 13.1661L25.1441 13.2073L25.0902 13.2493L25.0399 13.2919L24.9249 13.4055L24.8129 13.5219L24.7029 13.6427L24.5937 13.7671L24.486 13.8951L24.3796 14.0267L24.2747 14.1619L24.1533 14.3182L24.0312 14.4693L23.9076 14.6154L23.7819 14.7579L23.7546 14.7875L23.761 14.7709L23.784 14.708L23.8085 14.6407L23.8343 14.572L23.8616 14.4997L23.8904 14.4237L23.9198 14.3456L23.9514 14.2639L23.9852 14.1793L24.0218 14.0911L24.0606 13.9992L24.1023 13.9038L24.1461 13.8047L24.1806 13.7287L24.2173 13.6492L24.2568 13.5667L24.2977 13.4814L24.3416 13.3932L24.3875 13.3013L24.4364 13.2073L24.4874 13.1097L24.4917 13.0981V13.0952L24.5097 13.0359L24.5262 12.973L24.5427 12.9079L24.5449 12.8963V12.8934L24.5478 12.8443V12.7944L24.5427 12.7459L24.5334 12.7004L24.5219 12.6606L24.519 12.6519L24.5025 12.615L24.4809 12.576L24.4572 12.5441L24.4515 12.5369L24.4235 12.5073L24.3897 12.4776L24.3516 12.4516L24.3099 12.4292L24.2661 12.4103L24.2187 12.3952L24.1684 12.3814L24.1188 12.3727L24.0843 12.3641L24.0427 12.3583L24.001 12.3568L23.9557 12.3583L23.9098 12.3641L23.8623 12.3735L23.8142 12.3865L23.7654 12.4031L23.7158 12.4234L23.6662 12.4465L23.5893 12.4856L23.5161 12.5239L23.4464 12.5608L23.3795 12.5969L23.3163 12.6316L23.2531 12.6678L23.1813 12.7213L23.1144 12.7741L23.0512 12.8284L22.9901 12.8848L22.9327 12.9426L22.8788 13.0019L22.8156 13.0742L22.7545 13.1502L22.6949 13.229L22.6374 13.3107L22.5792 13.3975L22.5354 13.4829L22.4937 13.5696L22.452 13.6593L22.4111 13.7526L22.3701 13.8495L22.3299 13.9508L22.2897 14.0549L22.2494 14.1627L22.2113 14.2748L22.1726 14.3905L22.1108 14.5872L22.0526 14.7846L21.9987 14.9857L21.9477 15.1889L21.9003 15.3936L21.8572 15.6004L21.8306 15.7356L21.8097 15.8542L21.6955 16.0061L21.5705 16.1696L21.513 16.2426L21.457 16.3127L21.4031 16.3786L21.3499 16.4415L21.2989 16.5008L21.2501 16.5557L21.2019 16.6078L21.1552 16.6555L21.11 16.6997L21.0719 16.7358L21.0352 16.7669L21.0008 16.7944L20.9691 16.8175L20.9397 16.8356L20.9124 16.8508L20.888 16.8609L20.8664 16.8674L20.8477 16.8703H20.8326H20.8283H20.8262L20.8233 16.8674L20.819 16.8631L20.8147 16.8551L20.8082 16.8414L20.8025 16.8226L20.7974 16.798L20.7931 16.7691L20.791 16.7358V16.6975V16.6541L20.7938 16.6064L20.8427 15.9699L20.8916 15.3357L20.898 15.2844L20.9016 15.2301V15.1795L20.8973 15.1303L20.8894 15.0833L20.8772 15.0377L20.8614 14.9958L20.8405 14.956L20.8168 14.9199L20.7831 14.8786L20.7464 14.8418L20.7069 14.8092L20.6652 14.7817L20.62 14.7579L20.5726 14.7391L20.5237 14.7253L20.4763 14.7152L20.4274 14.7094H20.3771L20.3218 14.7137L20.2658 14.7239L20.2097 14.7391L20.1537 14.7593L20.1063 14.7796L20.0603 14.8034L20.0165 14.8316L19.9748 14.8627L19.9346 14.8974L19.8965 14.9358L19.8606 14.9777L19.8268 15.0218L19.7823 15.0819L19.742 15.1448L19.7061 15.2084L19.6752 15.2728L19.6479 15.3379L19.6264 15.4015L19.6027 15.4731L19.5754 15.5418L19.5445 15.6105L19.5085 15.6778L19.4741 15.7364L19.3275 15.8622L19.1723 15.9909L19.0171 16.1153L18.8612 16.2346L18.7046 16.3496L18.548 16.461L18.4539 16.5239L18.3561 16.5847L18.2563 16.6432L18.1528 16.6997L18.0458 16.7532L17.9366 16.8052L17.8231 16.8544L17.7074 16.9022L17.5881 16.9463L17.471 16.9875L17.4588 16.9889L17.4466 16.9904H17.4236L17.4121 16.9882L17.4035 16.9846L17.3977 16.9803L17.3927 16.9752L17.3862 16.9658L17.3769 16.9455L17.369 16.9231L17.3632 16.8985L17.3589 16.8711L17.3575 16.8407V16.8074L17.3618 16.7532L17.369 16.6968L17.379 16.6404L17.3927 16.5818L17.4028 16.5442L17.4128 16.5109L17.4229 16.4812L17.4329 16.4552L17.443 16.4335L17.4538 16.4133L17.4581 16.4046L17.4875 16.3272L17.5199 16.2498L17.5565 16.171L17.5967 16.0914L17.6406 16.0097L17.688 15.9266L17.7397 15.8427L17.7958 15.7573L17.8633 15.6582L17.9337 15.5592L18.0077 15.4615L18.086 15.3639L18.1672 15.2663L18.2512 15.1701L18.3403 15.0739L18.4316 14.9799L18.5271 14.8873L18.6248 14.7969L18.7269 14.7087L18.8325 14.6233L18.9417 14.5395L19.0538 14.4585L19.1543 14.3905L19.2556 14.3254L19.3598 14.2646L19.464 14.2068L19.5703 14.1525L19.6781 14.1012L19.7873 14.0535L19.8972 14.0093L19.9231 14.0007L19.9468 13.9949L19.9683 13.992H19.9885L20.0035 13.9927L20.0165 13.9963L20.0273 14.0007L20.0366 14.0072L20.0452 14.0159L20.0546 14.0289L20.0632 14.0462L20.0711 14.0672L20.0775 14.0932L20.0826 14.1193V14.1395L20.0819 14.1699L20.0797 14.2046L20.0768 14.2473V14.2856L20.0804 14.3109L20.0833 14.3225V14.3254L20.0919 14.3478L20.0962 14.3594L20.107 14.3796L20.1142 14.3898L20.1156 14.3919L20.1307 14.4086L20.1393 14.4165L20.1415 14.4187L20.1602 14.4324L20.1702 14.4389L20.1803 14.4433L20.2011 14.4505L20.2126 14.4534H20.2133L20.2335 14.4563H20.2449L20.2457 14.457H20.2643L20.2758 14.4548H20.2787L20.296 14.4505L20.3075 14.4469L20.3118 14.4447L20.3283 14.4368L20.3383 14.4303L20.3412 14.4281L20.3563 14.4165L20.3649 14.4086L20.3786 14.3926L20.385 14.384L20.3987 14.363L20.4188 14.3283L20.4368 14.2986L20.4526 14.2726L20.4677 14.2502L20.482 14.2306L20.4885 14.2205L20.5158 14.1627L20.541 14.1034L20.5611 14.0441L20.5776 13.9848L20.5905 13.9247L20.5984 13.8662L20.6027 13.8069V13.7483L20.5984 13.6897L20.5905 13.6311L20.5776 13.5733L20.5611 13.5161L20.5388 13.4561L20.5144 13.3997L20.4871 13.3454L20.4562 13.2941L20.4231 13.2464L20.3865 13.2008L20.3477 13.1589L20.306 13.1205L20.2608 13.0844L20.2133 13.0518L20.1623 13.0222L20.0847 12.9875L20.0071 12.9571L19.9281 12.9311L19.8484 12.9101L19.7672 12.8934L19.6846 12.8812L19.6012 12.8732L19.5172 12.8703H19.4309L19.3447 12.8761L19.2571 12.8855L19.1687 12.8992L19.0631 12.9202L18.9575 12.9448L18.8526 12.9744L18.747 13.007L18.6414 13.0432L18.5358 13.0836L18.4301 13.1285L18.3252 13.1769L18.2196 13.2283L18.1126 13.2854L17.9876 13.3671L17.8669 13.4503L17.7483 13.5364L17.6319 13.6253L17.5177 13.7172L17.4056 13.8126L17.2964 13.911L17.1901 14.013L17.0859 14.1178L16.9861 14.2241L16.8898 14.3326L16.7971 14.4425L16.7087 14.5546L16.6247 14.6682L16.5435 14.7853L16.4666 14.9039L16.3962 15.0197L16.3294 15.1368L16.2662 15.2547L16.2065 15.3733L16.1512 15.4919L16.1002 15.6127L16.06 15.7161L16.0097 15.7602L15.9472 15.8152L15.8128 15.9287L15.6763 16.0394L15.5362 16.1479L15.394 16.2527L15.2488 16.3547L15.1001 16.4538L14.9492 16.55L14.7955 16.6425L14.6382 16.7336L14.4794 16.8204L14.4111 16.8537L14.3429 16.8833L14.2761 16.9087L14.2092 16.9304L14.1439 16.947L14.0792 16.96L14.0153 16.9694L13.952 16.9745L13.8895 16.9759L13.8263 16.973L13.7652 16.9665L13.7042 16.9564L13.6582 16.9448L13.6144 16.9304L13.5713 16.9123L13.5303 16.892L13.4922 16.8682L13.4556 16.8407L13.4204 16.8103L13.3866 16.777L13.3536 16.7394L13.3227 16.6989L13.2932 16.6548L13.2652 16.6064L13.2393 16.555L13.2149 16.4986L13.1934 16.4429L13.1754 16.3612L13.1603 16.2759L13.1495 16.1891L13.1431 16.1008L13.1402 16.0126L13.1416 15.9222L13.1474 15.8318L13.1574 15.74L13.1711 15.6474L13.1912 15.5425L13.2142 15.4377L13.2415 15.3343L13.2717 15.2323L13.3062 15.131L13.3442 15.0305L13.3852 14.9307L13.4304 14.8324L13.4786 14.7347L13.5296 14.64L13.5856 14.5467L13.6445 14.4548L13.707 14.3652L13.7739 14.2777L13.8436 14.1916L13.9176 14.1077L13.9851 14.0354L14.0548 13.966L14.1266 13.8994L14.1999 13.8351L14.2753 13.775L14.3537 13.7172L14.4334 13.6608L14.516 13.608L14.5828 13.5682H14.5943L14.6209 13.5718L14.6446 13.5769L14.6647 13.5834L14.6813 13.5906L14.6949 13.5986L14.7064 13.6087L14.7165 13.6195L14.7244 13.6318L14.7316 13.6463L14.7395 13.6702L14.7445 13.6969L14.7474 13.7244V13.7562L14.7431 13.7902L14.7366 13.8278L14.7265 13.8683L14.7122 13.911L14.692 13.9638L14.6691 14.0188L14.6425 14.0752L14.613 14.1337L14.58 14.1952L14.544 14.2581L14.5045 14.3218L14.4449 14.4136L14.3824 14.5026L14.3163 14.5894L14.2473 14.6747L14.1748 14.7579L14.0993 14.8374L14.0224 14.9141L13.9449 14.9864L13.8658 15.0551L13.7854 15.1195L13.7351 15.1563L13.6862 15.1903L13.6381 15.22L13.5907 15.246L13.5432 15.2684L13.4965 15.288L13.4513 15.3046L13.4039 15.3183L13.3924 15.3227L13.3823 15.3292L13.373 15.3371L13.3651 15.3458L13.3586 15.3559L13.3543 15.3675L13.3335 15.4413L13.3155 15.5136L13.3011 15.5852L13.2903 15.6561L13.2832 15.7255L13.2796 15.7942V15.8615L13.2824 15.9273L13.2889 15.9895L13.2911 16.001L13.2954 16.0126L13.3011 16.0227L13.309 16.0321L13.3176 16.0401L13.3277 16.0466L13.3392 16.0509L13.3507 16.0538H13.3629H13.3744L13.3823 16.0517L13.503 16.0141L13.6259 15.9728L13.7494 15.928L13.8737 15.8803L13.9987 15.8282L14.1252 15.7732L14.2524 15.7139L14.3795 15.6517L14.5031 15.5867L14.6245 15.5179L14.7431 15.4456L14.8587 15.3704L14.9715 15.2923L15.0822 15.212L15.1756 15.1383L15.2654 15.0623L15.3501 14.9849L15.432 14.9047L15.5096 14.8229L15.5836 14.7391L15.6526 14.6537L15.7187 14.5655L15.764 14.499L15.8042 14.431L15.8416 14.3623L15.8753 14.2921L15.9048 14.2212L15.9307 14.1489L15.9529 14.0752L15.9716 14.0007L15.9853 13.9255L15.996 13.8488L16.0025 13.7707L16.0047 13.7027V13.6362L15.9982 13.5718L15.9896 13.5103L15.9766 13.4503L15.9601 13.3925L15.9393 13.3375L15.9148 13.2847L15.8875 13.2348L15.8545 13.1871L15.8179 13.1422L15.7776 13.101L15.7273 13.0554L15.6734 13.0135L15.6174 12.9759L15.5578 12.9412L15.4967 12.9101L15.4328 12.8826L15.366 12.858L15.297 12.8363L15.2251 12.8182L15.1511 12.8038L15.0656 12.7908L14.978 12.7814L14.8882 12.777H14.7538L14.6691 12.7806L14.5836 12.7879L14.4973 12.798L14.4097 12.8117L14.3199 12.8284L14.2071 12.8522L14.0957 12.8804L13.9858 12.9123L13.8766 12.9484L13.7681 12.9882L13.6611 13.0323L13.5562 13.08L13.452 13.1314L13.3385 13.1929L13.2271 13.2572L13.1194 13.3259L13.013 13.3968L12.9088 13.4713L12.8075 13.5494L12.7077 13.6311L12.6107 13.7157L12.5159 13.804L12.4232 13.8958L12.3334 13.9913L12.2457 14.0896L12.1595 14.1909L12.0762 14.2965L12.0022 14.3977L11.931 14.5004L11.8635 14.6053L11.8003 14.7116L11.7406 14.8193L11.6853 14.9293L11.6336 15.0414L11.5862 15.1542L11.5424 15.2699L11.5028 15.3863L11.4669 15.5049L11.4339 15.625L11.4059 15.7465L11.3821 15.8701L11.362 15.9967L11.3541 16.09L11.3498 16.1797V16.2665L11.3505 16.3511L11.3563 16.4342L11.3649 16.516L11.3764 16.5948L11.3915 16.6722L11.4102 16.7467L11.4324 16.819L11.4583 16.8899L11.4878 16.9586L11.5194 17.0244L11.5553 17.088L11.5991 17.1589L11.6458 17.2261L11.6947 17.2905L11.7464 17.352L11.801 17.4098L11.857 17.4648L11.9167 17.5169L11.9785 17.5653L12.0431 17.6109L12.1099 17.6528L12.1789 17.6919L12.2507 17.7288L12.3276 17.7628L12.4067 17.7939L12.4878 17.8213L12.5705 17.8452L12.6545 17.8655L12.7407 17.8821L12.8291 17.8958L12.9189 17.906L13.0109 17.9132L13.1043 17.9168H13.2415L13.3529 17.9103L13.4642 17.9002L13.5756 17.8864L13.6869 17.8676L13.7983 17.8452L13.9104 17.8184L14.0224 17.7874L14.1352 17.7526L14.2473 17.7136L14.3623 17.6695L14.5117 17.5971L14.6568 17.5227L14.7998 17.4446L14.9392 17.3628L15.0771 17.2797L15.2122 17.1914L15.3444 17.101L15.4752 17.007L15.6038 16.9094L15.7295 16.8096L15.8387 16.7177L15.8358 16.7597L15.8337 16.8718L15.8365 16.9542L15.843 17.0331L15.8509 17.1075L15.861 17.1799L15.8739 17.2493L15.889 17.3158L15.9062 17.3795L15.9263 17.4402L15.9486 17.4981L15.973 17.553L16.0011 17.6058L16.0312 17.6543L16.0686 17.7078L16.1088 17.7584L16.1519 17.804L16.1965 17.8467L16.2446 17.885L16.2935 17.9197L16.3452 17.9501L16.3991 17.9768L16.4551 17.9992L16.5133 18.0173L16.5794 18.0325L16.6462 18.0441L16.7159 18.0513L16.787 18.0542L16.8589 18.0528L16.9329 18.047L17.0083 18.0369L17.0859 18.0231L17.165 18.0058L17.254 17.9812L17.3431 17.9522L17.4308 17.9204L17.5199 17.8843L17.6082 17.8438L17.6966 17.7996L17.7843 17.7519L17.8683 17.7027L17.9423 17.6666L18.0213 17.6246L18.1032 17.5791L18.1866 17.5299L18.2728 17.4764L18.382 17.4055L18.4912 17.331L18.6019 17.2529L18.7132 17.1705L18.8598 17.0584L19.002 16.9463L19.14 16.8342L19.2197 16.7676L19.2959 16.7025L19.3699 16.6389L19.3929 16.6187L19.4087 16.9058L19.4166 16.9998L19.4266 17.0916L19.4403 17.182L19.4575 17.2717L19.4791 17.3599L19.4978 17.4229L19.52 17.4843L19.5466 17.5436L19.5768 17.6015L19.6113 17.6557L19.6486 17.7092L19.6903 17.7599L19.7269 17.7982L19.7672 17.8344L19.811 17.8676L19.8584 17.8987L19.908 17.9277L19.9612 17.9537L20.0172 17.9768L20.0761 17.9978L20.1365 18.0159L20.148 18.0188H20.1573H20.2385L20.3024 18.0123L20.3664 18.0014L20.4303 17.9862L20.4935 17.966L20.5575 17.9421L20.6214 17.9125L20.6854 17.8785L20.75 17.8409L20.8326 17.7852L20.9153 17.7252L20.9979 17.6615L21.0805 17.5928L21.1624 17.5198L21.245 17.4424L21.3277 17.3607L21.4282 17.2536L21.5281 17.1415L21.6272 17.0265L21.6797 16.9622L21.6775 17.002L21.6747 17.0996V17.1936L21.6761 17.2854L21.6797 17.373L21.6862 17.4583L21.6941 17.54L21.7056 17.6181L21.7178 17.6926L21.7329 17.7635L21.7365 17.7751L21.7379 17.7794L21.7566 17.8192L21.7781 17.8568L21.7824 17.864L21.8083 17.898L21.8399 17.9327L21.8758 17.9645L21.9153 17.992L21.957 18.0173L22.0023 18.0397L22.0511 18.0578L22.1029 18.0745L22.1575 18.0875L22.2149 18.0976L22.2746 18.1048L22.3191 18.1092H22.3665L22.4139 18.1056L22.4606 18.0976L22.5081 18.0839L22.5533 18.0665L22.5993 18.0463L22.6446 18.0202L22.6934 17.9891L22.7387 17.9551L22.7804 17.919L22.817 17.8806L22.8493 17.8401L22.8774 17.7975L22.8982 17.7555L22.9025 17.7447L22.9054 17.7331V17.7273L22.9068 17.7071L22.9097 17.6926L22.9133 17.6803L22.9197 17.6651L22.932 17.6376L22.9434 17.6037L22.9528 17.5733L22.9751 17.5154L22.9981 17.4482L23.0182 17.3773L23.0368 17.3028L23.0527 17.2233L23.0663 17.1415L23.0778 17.0743L23.0914 17.0128L23.1073 16.9549L23.1252 16.9007L23.1446 16.8501L23.1669 16.8031L23.192 16.7582L23.3113 16.5594L23.4327 16.3641L23.5563 16.1724L23.6813 15.9851L23.8085 15.8014L23.9378 15.6214L24.0269 15.502L24.1196 15.3813L24.2165 15.2605L24.3178 15.1383L24.4235 15.0146L24.5341 14.8902L24.6483 14.7644L24.7669 14.6371L24.8107 14.5915L24.8272 14.64L24.8495 14.7152L24.8682 14.7723L24.8897 14.8287L24.9149 14.883L24.9429 14.9358L24.9759 14.9857L25.0126 15.0334L25.0535 15.0782L25.0988 15.1209L25.1347 15.1484L25.175 15.173L25.2166 15.1954L25.2626 15.2156L25.3115 15.2323L25.3632 15.246L25.4243 15.2598L25.4875 15.2706L25.5507 15.2764L25.6132 15.2778L25.6764 15.275L25.7389 15.267L25.8007 15.2554L25.8625 15.2388L25.9415 15.2128L26.0199 15.1831L26.0982 15.1484L26.1758 15.1101L26.2533 15.0667L26.3302 15.0197L26.4057 14.969L26.4789 14.9148L26.5508 14.8584L26.6212 14.7984L26.6621 14.76L26.6356 14.8678L26.5917 15.0544L26.5522 15.241L26.512 15.4442L26.4746 15.6452L26.4416 15.8448L26.4114 16.0423L26.3848 16.2375L26.3626 16.4299L26.3432 16.6216L26.3302 16.7684L26.3202 16.913L26.3137 17.0555L26.3094 17.1943L26.308 17.331L26.3094 17.4648L26.3137 17.5964L26.3202 17.7259L26.3302 17.8517L26.3324 17.8633L26.3532 17.9479L26.3776 18.0318L26.4064 18.1135L26.4394 18.1916L26.4753 18.2683L26.5156 18.342L26.5594 18.4129L26.6075 18.4816L26.6586 18.5467L26.7139 18.6104L26.7728 18.6704L26.8367 18.7297L26.9 18.776L26.9632 18.8179L27.0293 18.857L27.0975 18.8924L27.1679 18.9242L27.2405 18.9517L27.3059 18.972L27.3734 18.9879L27.4424 18.9994L27.5135 19.0074L27.5868 19.0103H27.6615L27.7384 19.0038L27.816 18.9929L27.8914 18.9785L27.9647 18.9597L28.0365 18.9372L28.1062 18.9105L28.1745 18.8794L28.2528 18.8396L28.3311 18.7955L28.4087 18.7478L28.4856 18.6971L28.5632 18.6422L28.6724 18.5511L28.7794 18.457L28.885 18.358L28.9892 18.2553L29.0919 18.149L29.1933 18.0369L29.2938 17.9211L29.393 17.8018L29.5324 17.6225L29.6681 17.4409L29.8011 17.258L29.9297 17.0721L29.9914 16.9803L30.0015 16.9962L30.041 17.0497L30.0827 17.1003L30.128 17.1473L30.1754 17.1914L30.2264 17.2312L30.2788 17.2681L30.3356 17.3014L30.3945 17.331L30.4556 17.3563L30.5188 17.3787L30.5856 17.3968L30.6539 17.4113L30.7243 17.4221L30.7976 17.4301L30.873 17.4337H30.952L31.0354 17.4286L31.1173 17.42L31.1984 17.4069L31.2775 17.3889L31.3565 17.3679L31.4341 17.3419L31.5103 17.3122L31.585 17.2782L31.6805 17.2305L31.7746 17.1784L31.8666 17.1235L31.9564 17.0649L32.0462 17.0027L32.1331 16.9369L32.2337 16.8551L32.3343 16.7691L32.4327 16.6809L32.5297 16.5876L32.6246 16.4921L32.9292 16.1818L32.9256 16.2072L32.9084 16.3315L32.8897 16.4603L32.8681 16.5933L32.8459 16.73L32.8214 16.8703L32.7956 17.015L32.7683 17.1632L32.7295 17.357L32.6871 17.5501L32.6404 17.744L32.5901 17.9378L32.5362 18.1316L32.4773 18.3261L32.4148 18.52L32.3573 18.6892L32.2962 18.8562L32.2323 19.0204L32.1655 19.1831L32.0958 19.343L32.0225 19.4999L31.9456 19.6547L31.8666 19.8073L31.807 19.9157L31.7459 20.0199L31.6827 20.1197L31.618 20.2151L31.5519 20.307L31.4837 20.3959L31.4133 20.4806L31.3414 20.5623L31.2674 20.6389L31.192 20.7134L31.1137 20.7836L31.0555 20.8342L30.9973 20.8798L30.9362 20.9217L30.8737 20.96L30.8098 20.9947L30.7257 21.0345L30.6409 21.0692L30.5547 21.1003L30.4649 21.1264L30.4204 21.1394L30.378 21.1473L30.3377 21.1531L30.2997 21.1553L30.2637 21.1539L30.2293 21.1502L30.1969 21.143L30.166 21.1329L30.1366 21.1199L30.1086 21.1032L30.0813 21.0844L30.054 21.062L30.0281 21.036L29.995 20.9976L29.9649 20.9564L29.9376 20.913L29.9139 20.8675L29.8923 20.8197L29.8743 20.7706L29.8593 20.7185L29.847 20.6642L29.8377 20.6071L29.8312 20.5493V20.4748L29.8341 20.4003L29.8406 20.3287L29.8506 20.2585L29.8643 20.1913L29.8801 20.1262L29.8995 20.0625L29.9218 20.0025L29.9483 19.9439L29.9778 19.8875L30.0108 19.8333L30.0547 19.7675L30.1021 19.706L30.1524 19.646L30.2048 19.5903L30.2609 19.5375L30.3198 19.4876L30.3816 19.4413L30.4462 19.3972L30.5145 19.3567L30.5849 19.3184L30.6567 19.2829L30.73 19.2518L30.804 19.2236L30.8802 19.1983L30.9578 19.1766L31.0368 19.1578L31.1173 19.1426L31.1999 19.1311L31.2825 19.1209L31.3637 19.1159L31.4449 19.1144L31.5239 19.1159L31.6015 19.1202L31.6784 19.1296L31.7538 19.1419L31.8285 19.1578L31.9047 19.1781L31.9162 19.1795H31.9277L31.9392 19.1781L31.9507 19.1737L31.9614 19.1679L31.9708 19.1607L31.9787 19.152L31.983 19.1455L32.0089 19.105L32.0347 19.0595L32.0606 19.0103L32.0872 18.9568L32.113 18.8989L32.1389 18.8382L32.1648 18.7731L32.1913 18.7044L32.2201 18.6241L32.2459 18.5474L32.2689 18.4729L32.2876 18.4006L32.3027 18.3305L32.3149 18.2632L32.3243 18.2003V18.1887L32.3235 18.1772L32.3207 18.1656L32.3156 18.1547L32.3092 18.1446L32.3013 18.1359L32.2912 18.1287L32.2811 18.1236L32.2697 18.12H32.2689L32.1719 18.0991L32.0735 18.0831L31.9765 18.0716L31.8795 18.0636L31.784 18.06H31.6891L31.6037 18.0643L31.5189 18.0716L31.4348 18.0817L31.3515 18.0954L31.2689 18.1121L31.1632 18.1388L31.0583 18.1685L30.9563 18.2025L30.8557 18.2401L30.7573 18.282L30.6603 18.3276L30.5648 18.3768L30.4714 18.4303L30.3801 18.4874L30.2903 18.5482L30.2027 18.6125L30.1186 18.6798L30.0367 18.7507L29.9577 18.8251L29.8808 18.9025L29.8068 18.9828L29.735 19.0674L29.6667 19.1542L29.6013 19.2432L29.5395 19.3343L29.4813 19.4268L29.426 19.5216L29.3743 19.6178L29.3254 19.7161L29.2809 19.8152L29.2399 19.9172L29.2012 20.0213L29.1753 20.1088L29.153 20.1963L29.1358 20.2846L29.1236 20.3728L29.1149 20.4617L29.1121 20.5507V20.6404L29.1185 20.7308L29.1272 20.8103L29.1386 20.8884L29.1545 20.9644L29.1731 21.0381L29.1954 21.1105L29.2213 21.1813L29.25 21.25L29.2831 21.3173L29.319 21.3817L29.3585 21.4446L29.4016 21.5046L29.4483 21.5617L29.4986 21.616L29.5518 21.668L29.6092 21.7165L29.6696 21.7621L29.7342 21.8055L29.8011 21.846L29.865 21.8792L29.9318 21.9089L30.0001 21.9349L30.0719 21.9559L30.1445 21.9725L30.2199 21.9863L30.2968 21.9949L30.3765 22H30.4577L30.5418 21.9978L30.5389 21.9928ZM4.61434 19.3683H4.62583L4.65313 19.3625L4.66319 19.3603L4.70127 19.348L4.7415 19.3307L4.77886 19.3104L4.8155 19.2844L4.84855 19.2555L4.87945 19.2229L4.9089 19.186L4.94554 19.1325L4.97787 19.0754L5.00733 19.0153L5.03319 18.9517L5.05547 18.8844L5.07055 18.828L5.08205 18.7752L5.09067 18.7246L5.0957 18.6754V18.6284L5.09426 18.5894L5.0957 18.4787L5.09929 18.3623L5.10576 18.2437L5.11438 18.1207L5.12516 17.9956L5.13953 17.8669L5.15605 17.736L5.18191 17.548L5.21209 17.3585L5.24657 17.1661L5.28465 16.9723L5.32704 16.7763L5.3723 16.5789L5.42116 16.3793L5.47145 16.179L5.52605 15.9765L5.58281 15.7725L5.64316 15.5693L5.70638 15.369L5.77248 15.1708L5.84145 14.9748L5.91401 14.7817L5.91689 14.7702L5.91833 14.7586V14.747L5.91545 14.7354L5.91114 14.7246L5.90468 14.7145L5.89677 14.7051L5.88743 14.6971L5.87666 14.6913L5.86588 14.687L5.85438 14.6848H5.84433L5.75308 14.6863L5.6604 14.6942L5.56916 14.7058L5.4772 14.7224L5.38667 14.7427L5.27531 14.7716L5.16611 14.8027L5.05834 14.8367L4.95416 14.8736L4.85358 14.9119L4.75731 14.951L4.66607 14.9907L4.57913 15.0312L4.52525 15.0573L4.47496 15.0811L4.42754 15.1036L4.38372 15.1245L4.34276 15.1433L4.30469 15.1607L4.29391 15.1665L4.28457 15.1737L4.27667 15.1831L4.2702 15.1932L4.26589 15.2048L4.26445 15.2113L4.23715 15.3285L4.21129 15.45L4.18758 15.5758L4.16531 15.7053L4.14447 15.8383L4.12435 15.9765L4.10711 16.1189L4.09059 16.265L4.07191 16.4617L4.05682 16.6577L4.04532 16.8537L4.0367 17.0475L4.03167 17.2421L4.03024 17.4352V17.5783L4.03455 17.7186L4.04101 17.8553L4.04892 17.9884L4.05969 18.1186L4.07263 18.2459L4.08771 18.3703L4.10567 18.491L4.11933 18.5756L4.13513 18.6566L4.15166 18.7347L4.17034 18.8078L4.18901 18.8772L4.21057 18.943L4.23284 19.0045L4.25655 19.0624L4.2817 19.1166L4.309 19.1672L4.33702 19.2121L4.34348 19.2215L4.37222 19.2547L4.40383 19.2851L4.43616 19.3111L4.46706 19.3314L4.47568 19.3357L4.50298 19.3487L4.51088 19.3516L4.53818 19.3603L4.54968 19.3632L4.57698 19.3675H4.58775L4.61506 19.3683H4.61434Z" fill="#FFDDC7"></path>
                                    </svg></a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/meowsi">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="58" height="28" viewBox="0 0 58 28" fill="none">
                                        <rect width="58" height="28" rx="5" fill="#242831"></rect>
                                        <path d="M12.03 10.3909H13.674C13.9386 10.3909 14.1593 10.6116 14.1593 10.8762V17.6186C14.1593 17.8945 13.9386 18.1152 13.674 18.1152H12.3717C12.0958 18.1152 11.8751 17.8945 11.8751 17.6186V13.8778L10.1758 16.8355C10.0987 16.9571 9.97703 17.0343 9.83343 17.0343H9.59078C9.44718 17.0343 9.32552 16.9571 9.24841 16.8355L7.54916 13.8778V17.6186C7.54916 17.8945 7.32845 18.1152 7.05255 18.1152H5.7502C5.48561 18.1152 5.26489 17.8945 5.26489 17.6186V10.8762C5.26489 10.6109 5.48561 10.3909 5.7502 10.3909H7.39426C7.61498 10.3909 7.80245 10.5012 7.91281 10.6887L9.71178 13.8558L11.5107 10.6887C11.6211 10.5012 11.8086 10.3909 12.0293 10.3909" fill="#FFFDF0"></path>
                                        <path d="M20.1297 16.2398C20.3943 16.2398 20.615 16.4492 20.615 16.7251V17.6186C20.615 17.8945 20.3943 18.1152 20.1297 18.1152H15.859C15.5938 18.1152 15.373 17.8945 15.373 17.6186V10.8761C15.373 10.6109 15.5938 10.3901 15.859 10.3901H20.0194C20.2953 10.3901 20.516 10.6109 20.516 10.8761V11.7809C20.516 12.0462 20.2953 12.2662 20.0194 12.2662H17.658V13.3259H19.677C19.9416 13.3259 20.1623 13.5466 20.1623 13.8112V14.617C20.1623 14.8929 19.9416 15.1136 19.677 15.1136H17.658V16.2391H20.1297V16.2398Z" fill="#FFFDF0"></path>
                                        <path d="M41.0734 10.3908H42.6291C42.8943 10.3908 43.0818 10.6448 43.004 10.8987L40.9956 17.6963C40.9185 17.939 40.6865 18.1158 40.4219 18.1158H39.2858C39.0205 18.1158 38.7892 17.9397 38.7227 17.6857L37.641 13.8345L36.5594 17.6857C36.4823 17.9397 36.2503 18.1158 35.9857 18.1158H34.8495C34.5956 18.1158 34.3642 17.9397 34.2871 17.6963L32.2787 10.8987C32.2016 10.6448 32.3891 10.3908 32.6537 10.3908H34.2093C34.43 10.3908 34.6288 10.545 34.684 10.7658L35.6333 14.7712L36.7695 10.7431C36.8247 10.5337 37.0234 10.3901 37.2441 10.3901H38.0386C38.2593 10.3901 38.4468 10.5337 38.5133 10.7431L39.6388 14.7712L40.5988 10.7658C40.6426 10.545 40.8414 10.3908 41.0734 10.3908Z" fill="#FFFDF0"></path>
                                        <path d="M49.5587 15.7538C49.5587 17.0894 48.3999 18.2481 46.5238 18.2481C45.2547 18.2481 43.8752 17.8173 43.3899 16.5928C43.3015 16.3834 43.4119 16.14 43.6326 16.0742L44.8685 15.688C45.0453 15.6328 45.2215 15.7099 45.3212 15.8648C45.498 16.1407 45.8836 16.3508 46.4248 16.3508C47.0204 16.3508 47.2744 16.0749 47.2744 15.7884C47.2744 15.325 46.7007 15.2804 45.9282 15.093C44.4277 14.7287 43.5774 14.1217 43.5774 12.7096C43.5774 11.2976 44.8133 10.2485 46.5125 10.2485C47.7151 10.2485 48.7855 10.8003 49.2163 11.86C49.3047 12.0807 49.1724 12.3234 48.9404 12.3892L47.7151 12.687C47.5496 12.7203 47.3841 12.6651 47.2957 12.5328C47.1634 12.3234 46.9207 12.1685 46.5345 12.1685C46.0817 12.1685 45.762 12.356 45.762 12.709C45.762 13.1504 46.4354 13.2056 47.0311 13.3711C48.9184 13.901 49.558 14.5299 49.558 15.7545" fill="#FFFDF0"></path>
                                        <path d="M50.8168 10.3909H52.1192C52.3951 10.3909 52.6158 10.6116 52.6158 10.8762V17.6186C52.6158 17.8945 52.3951 18.1152 52.1192 18.1152H50.8168C50.5516 18.1152 50.3315 17.8945 50.3315 17.6186V10.8762C50.3315 10.6109 50.5523 10.3909 50.8168 10.3909Z" fill="#FFFDF0"></path>
                                        <path d="M28.6066 13.9321C28.5933 13.9135 28.574 13.9008 28.5514 13.8922C28.5441 13.8895 28.5374 13.8849 28.5294 13.8836C28.5248 13.8829 28.5015 13.8789 28.4643 13.8756C28.4517 13.8743 28.4377 13.8736 28.4224 13.8729C28.2835 13.8656 28.0308 13.8749 27.7955 13.9999C27.7171 14.0411 27.6399 14.0956 27.5701 14.1668C27.5243 14.2133 27.5243 14.2891 27.5715 14.335C27.5947 14.3576 27.6246 14.3695 27.6552 14.3695C27.6705 14.3695 27.6858 14.3662 27.7004 14.3602C27.7144 14.3542 27.7284 14.3456 27.7397 14.3336C28.0242 14.0451 28.4836 14.1169 28.4896 14.1182C28.5055 14.1209 28.5215 14.1202 28.5368 14.1169C28.582 14.1063 28.6185 14.0697 28.6272 14.0212C28.6312 13.9979 28.6258 13.9753 28.6172 13.9554C28.6139 13.9481 28.6119 13.9394 28.6066 13.9328" fill="#FFFDF0"></path>
                                        <path d="M25.4538 14.1283C25.38 14.0452 25.2962 13.9827 25.2105 13.9355C24.8867 13.756 24.5284 13.7952 24.5098 13.7972C24.4911 13.7999 24.4752 13.8065 24.4606 13.8165C24.4233 13.8404 24.4007 13.8836 24.406 13.9302C24.4074 13.9408 24.412 13.9501 24.416 13.9601C24.424 13.9794 24.4346 13.9973 24.4506 14.0093C24.4745 14.0279 24.5058 14.0379 24.5383 14.0339C24.5403 14.0339 24.6062 14.0266 24.7019 14.0332C24.8621 14.0445 25.1061 14.0964 25.2763 14.2872C25.2995 14.3138 25.3321 14.3271 25.3654 14.3271C25.3933 14.3271 25.4219 14.3171 25.4445 14.2971C25.4598 14.2832 25.4691 14.2659 25.4757 14.2479C25.4883 14.214 25.4837 14.1761 25.4631 14.1449C25.4598 14.1396 25.4584 14.1336 25.4538 14.1289" fill="#FFFDF0"></path>
                                        <path d="M27.575 15.1376C27.5644 15.1249 27.5518 15.115 27.5378 15.1083C27.5238 15.101 27.5092 15.097 27.4939 15.0957C27.4633 15.093 27.4321 15.1023 27.4068 15.1236C27.3796 15.1469 27.353 15.1662 27.3277 15.1821C27.3025 15.1981 27.2779 15.2114 27.2546 15.2207C27.2081 15.2406 27.1648 15.2486 27.1256 15.2493C27.0671 15.2499 27.0173 15.2333 26.976 15.212C26.9621 15.2047 26.9495 15.1974 26.9375 15.1901C26.9016 15.1675 26.8657 15.1336 26.8311 15.0937C26.8072 15.0664 26.7846 15.0365 26.7633 15.0059C26.752 14.99 26.7407 14.9747 26.7307 14.9587C26.7886 14.9341 26.8617 14.8816 26.8969 14.7806C26.9003 14.7713 26.9049 14.7639 26.9076 14.754C26.9202 14.7034 26.9122 14.6636 26.8909 14.633C26.8803 14.6177 26.8664 14.6044 26.8497 14.5931C26.8165 14.5705 26.7739 14.5552 26.7281 14.5452C26.7055 14.5406 26.6815 14.5366 26.6583 14.5339C26.6117 14.5286 26.5659 14.5266 26.528 14.5266C26.4143 14.5266 26.2295 14.5406 26.165 14.633C26.1543 14.6483 26.147 14.6662 26.1437 14.6862C26.141 14.7061 26.1417 14.7287 26.1484 14.754C26.1743 14.857 26.2587 14.9335 26.3598 14.974C26.3146 15.0897 26.2687 15.1362 26.2394 15.1568C26.2341 15.1602 26.2288 15.1648 26.2248 15.1668C26.0865 15.238 25.9768 15.2433 25.8997 15.23C25.8691 15.2247 25.8452 15.2167 25.8253 15.208C25.812 15.2021 25.8013 15.1974 25.7927 15.1921C25.7787 15.1841 25.7694 15.1775 25.7674 15.1761C25.7428 15.1548 25.7116 15.1455 25.6817 15.1475C25.6664 15.1489 25.6517 15.1529 25.6378 15.1595C25.6238 15.1662 25.6112 15.1755 25.6006 15.1881C25.5786 15.2127 25.5693 15.2439 25.5713 15.2745C25.572 15.2898 25.576 15.3044 25.5826 15.3184C25.5893 15.3324 25.5986 15.345 25.6112 15.3563C25.6152 15.3603 25.6571 15.3955 25.7302 15.4268C25.7794 15.4474 25.8419 15.4666 25.917 15.4726C25.9775 15.4773 26.0473 15.4706 26.1231 15.4533C26.1889 15.4387 26.2581 15.4175 26.3338 15.3782C26.3558 15.3669 26.3771 15.353 26.3977 15.3363C26.4176 15.3197 26.4369 15.3011 26.4555 15.2798C26.4921 15.2373 26.5253 15.1854 26.5546 15.1236C26.623 15.2227 26.7121 15.329 26.8112 15.3915C26.8943 15.4434 27.0006 15.4873 27.1243 15.4873C27.2479 15.4873 27.4015 15.4401 27.5611 15.3044C27.5737 15.2938 27.5837 15.2812 27.5903 15.2672C27.5976 15.2532 27.6016 15.2386 27.603 15.2233C27.6049 15.1994 27.5976 15.1761 27.5857 15.1548C27.5823 15.1489 27.5804 15.1422 27.5757 15.1362" fill="#FFFDF0"></path>
                                        <path d="M26.5317 9C23.4018 9 21.166 11.152 21.166 13.9927C21.166 16.8334 23.4018 19 26.5317 19C29.6616 19 31.8973 16.848 31.8973 13.9927C31.8973 11.1373 29.6616 9 26.5317 9ZM30.3742 14.718C30.3742 14.718 30.3709 14.718 30.3689 14.718L30.0445 14.704C30.0232 14.8151 29.9973 14.9221 29.9674 15.0258L30.204 15.065C30.2685 15.0757 30.3124 15.1375 30.3018 15.202C30.2918 15.2598 30.2413 15.301 30.1848 15.301C30.1781 15.301 30.1721 15.301 30.1655 15.2997L29.8903 15.2538C29.6423 15.8994 29.1922 16.3853 28.546 16.7024C27.8579 17.0402 27.0868 17.1106 26.5609 17.1106C25.9912 17.1106 25.1588 17.0275 24.4315 16.6326C23.8372 16.3095 23.4264 15.8402 23.2036 15.2319L22.9969 15.2751C22.9889 15.2771 22.9803 15.2778 22.9723 15.2778C22.9171 15.2778 22.8679 15.2392 22.856 15.1834C22.8427 15.1189 22.8839 15.0557 22.9477 15.0424L23.1305 15.0039C23.1033 14.9041 23.08 14.8011 23.062 14.6947L22.6931 14.7093H22.6884C22.6246 14.7093 22.5721 14.6588 22.5694 14.595C22.5668 14.5292 22.618 14.474 22.6838 14.4713L23.0301 14.4581C22.9617 13.766 23.1338 13.0274 23.5573 12.2024C23.5646 12.1844 23.5852 12.1159 23.6065 12.0488C23.8631 11.2185 23.9589 11.0629 24.0765 11.0297C24.0985 11.0237 24.1217 11.0203 24.145 11.0203C24.3072 11.0203 24.4588 11.1706 24.6197 11.3295C24.7307 11.4392 24.8823 11.7563 24.9634 11.7563C24.9687 11.7563 24.9727 11.7563 24.9767 11.7543C25.4753 11.5675 25.9998 11.3036 26.5809 11.2929C27.1572 11.2823 27.6126 11.5615 28.1259 11.7317C28.1917 11.7317 28.3353 11.4086 28.421 11.3155C28.5646 11.1586 28.7009 11.0104 28.8518 11.0104C28.893 11.0104 28.9316 11.021 28.9668 11.0423C29.1304 11.1407 29.2368 11.4611 29.3411 11.8088C29.3577 11.8646 29.3764 11.9278 29.3843 11.9458C29.7207 12.4949 30.1681 13.5958 30.0811 14.4667L30.3795 14.48C30.4454 14.4826 30.4959 14.5385 30.4932 14.6043C30.4906 14.6681 30.4374 14.718 30.3742 14.718Z" fill="#FFFDF0"></path>
                                    </svg></a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/dashdog">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <g clip-path="url(#clip0_712_10220)">
                                            <rect width="41" height="28" rx="5" fill="#553F8E"></rect>
                                            <path d="M15.4374 12.4072C15.4772 12.4101 15.5165 12.4125 15.5558 12.4145C15.6878 12.4218 15.8234 12.4257 15.9613 12.4257C16.3321 12.4257 16.6929 12.3974 17.044 12.3403C17.3956 12.2831 17.727 12.1957 18.0388 12.0771C18.3506 11.9585 18.6373 11.8071 18.8991 11.623C19.1608 11.439 19.3866 11.2187 19.5762 10.9629C19.7657 10.7071 19.9135 10.4146 20.0195 10.0855C20.1256 9.75642 20.1781 9.38729 20.1781 8.97813C20.1781 8.54554 20.1069 8.15786 19.9641 7.81559C19.8212 7.47333 19.6218 7.18379 19.3665 6.94699C19.1107 6.71018 18.8063 6.52904 18.4532 6.40307C18.1002 6.27758 17.7138 6.2146 17.293 6.2146C16.9547 6.2146 16.6144 6.23559 16.2717 6.27807C16.0036 6.31127 15.7409 6.36303 15.4846 6.43285C15.3574 6.46752 15.2705 6.58421 15.268 6.71506L15.1551 12.1005C15.1517 12.2607 15.2759 12.3954 15.4364 12.4067L15.4374 12.4072ZM17.3337 8.36781C17.3465 8.17007 17.5488 8.02994 17.7339 8.10367C17.7633 8.11538 17.7918 8.12857 17.8188 8.14273C17.9485 8.21157 18.055 8.3019 18.1385 8.41469C18.2224 8.52747 18.2823 8.65686 18.3192 8.80285C18.356 8.94933 18.3727 9.10118 18.3697 9.25888V9.3204C18.3639 9.48983 18.3324 9.65486 18.275 9.81403C18.2175 9.97369 18.137 10.1182 18.0324 10.2481C17.9278 10.3785 17.8036 10.4878 17.6597 10.5772C17.6583 10.5782 17.6568 10.5791 17.6553 10.5796C17.4525 10.7041 17.1928 10.5342 17.208 10.2974L17.3332 8.36781H17.3337Z" fill="white"></path>
                                            <path d="M19.9332 12.4305L21.6243 12.5955C21.7588 12.6087 21.8821 12.5198 21.911 12.3885L22.0343 11.8353C22.0613 11.7137 22.1698 11.6273 22.295 11.6273H22.8808C23.002 11.6273 23.1076 11.7083 23.139 11.8246L23.2908 12.3934C23.3251 12.5223 23.4503 12.6058 23.5829 12.5887L25.2293 12.3773C25.3918 12.3563 25.4974 12.1966 25.4517 12.0399L23.877 6.63584C23.8427 6.51768 23.7307 6.4381 23.607 6.44445L21.5541 6.54698C21.4411 6.55284 21.3439 6.62852 21.3115 6.73642L19.703 12.0902C19.6548 12.2503 19.7658 12.4144 19.9327 12.4305H19.9332ZM22.5925 8.7583L22.9279 10.2846H22.2665L22.593 8.7583H22.5925Z" fill="white"></path>
                                            <path d="M25.9941 9.6905C26.1424 9.84674 26.3206 9.96881 26.5278 10.0567C26.7355 10.1446 26.9653 10.1885 27.2182 10.1885H27.3591C27.418 10.1885 27.4813 10.1915 27.5486 10.1973C27.6164 10.2032 27.6851 10.2124 27.7558 10.2256C27.8265 10.2388 27.8894 10.2579 27.9453 10.2828C28.0013 10.3077 28.047 10.3399 28.0823 10.3794C28.1177 10.419 28.1354 10.4663 28.1354 10.522C28.1354 10.604 28.1103 10.667 28.0602 10.7105C28.0102 10.7544 27.9493 10.7871 27.8771 10.8091C27.8049 10.8311 27.7293 10.8443 27.6498 10.8486C27.5702 10.853 27.5025 10.855 27.447 10.855C27.1529 10.855 26.8538 10.8164 26.5494 10.7388C26.4782 10.7207 26.4085 10.7007 26.3407 10.6787C26.0167 10.5738 25.6769 10.7832 25.6405 11.1206L25.5654 11.8213C25.5404 12.0542 25.671 12.2748 25.8885 12.3642C25.9116 12.3735 25.9347 12.3832 25.9582 12.3925C26.1212 12.4579 26.2911 12.5195 26.4679 12.5766C26.6442 12.6337 26.8185 12.6811 26.9908 12.7192C27.1627 12.7572 27.3208 12.7763 27.4651 12.7763C27.8388 12.7763 28.1879 12.7265 28.5129 12.6274C28.838 12.5278 29.1218 12.3788 29.3644 12.1801C29.6069 11.9814 29.7979 11.7319 29.9379 11.4321C30.0778 11.1323 30.1475 10.7822 30.1475 10.3814C30.1475 10.1475 30.1132 9.93317 30.0439 9.73884C29.9752 9.54451 29.875 9.37704 29.7439 9.23642C29.6128 9.0958 29.4537 8.98351 29.2652 8.89855C29.0771 8.81359 28.865 8.76428 28.6298 8.74963C28.5827 8.74377 28.5223 8.74182 28.4491 8.74279C28.3755 8.74426 28.2964 8.74426 28.211 8.74279C28.1255 8.74133 28.0396 8.73645 27.9532 8.72766C27.8663 8.71887 27.7872 8.70373 27.7151 8.68176C27.6429 8.65979 27.584 8.62903 27.5388 8.58948C27.4931 8.54993 27.4691 8.49818 27.4661 8.43373C27.4632 8.37807 27.4779 8.32973 27.5103 8.2892C27.5427 8.24819 27.5854 8.21548 27.638 8.19058C27.691 8.16567 27.7514 8.14614 27.8187 8.1315C27.8864 8.11685 27.9532 8.10611 28.0195 8.09878C28.0858 8.09146 28.1491 8.08707 28.209 8.0856C28.2689 8.08414 28.3185 8.08316 28.3568 8.08316C28.5655 8.08316 28.7796 8.10611 28.9986 8.15152C29.0128 8.15444 29.0265 8.15737 29.0403 8.1603C29.3536 8.2272 29.656 8.01285 29.6855 7.69597L29.7567 6.93917C29.7798 6.69163 29.6285 6.4558 29.3884 6.38695L29.384 6.38549C29.2401 6.34448 29.0923 6.31079 28.9406 6.28442C28.7894 6.25805 28.6372 6.23999 28.484 6.22974C28.3313 6.21948 28.1825 6.2146 28.0386 6.2146C27.7151 6.2146 27.4018 6.26587 27.0988 6.36791C26.7959 6.47045 26.5278 6.61741 26.2941 6.80881C26.0604 7.00021 25.8733 7.23262 25.7338 7.50604C25.5944 7.77946 25.5242 8.08853 25.5242 8.43373C25.5242 8.68518 25.5654 8.91857 25.6474 9.1334C25.7299 9.34823 25.8453 9.53426 25.9936 9.6905H25.9941Z" fill="white"></path>
                                            <path d="M30.8774 12.7154H31.8952C32.1545 12.7154 32.3666 12.5108 32.3749 12.2535L32.4221 10.7946H33.4365L33.4498 12.3248C33.4522 12.5958 33.6805 12.8106 33.9526 12.7975L35.1919 12.7384C35.4521 12.7262 35.6544 12.5099 35.649 12.2511L35.5287 6.91591C35.5228 6.66152 35.3176 6.45597 35.0613 6.44962L33.9982 6.42179C33.7287 6.41495 33.5062 6.62979 33.5057 6.89784L33.4984 9.79516H32.5193L32.6317 7.12049C32.6425 6.8578 32.4383 6.63565 32.1741 6.62393L31.0409 6.57168C30.7723 6.55948 30.5459 6.76845 30.5391 7.03553L30.3981 12.2262C30.3908 12.4947 30.6078 12.7164 30.8778 12.7164L30.8774 12.7154Z" fill="white"></path>
                                            <path d="M20.1185 14.415C19.7847 14.1054 19.3869 13.8691 18.9259 13.7046C18.4648 13.5405 17.9601 13.458 17.4111 13.458C16.9697 13.458 16.5248 13.4858 16.0775 13.541C15.7024 13.5874 15.3361 13.6616 14.9782 13.7632C14.8549 13.7978 14.7709 13.9111 14.768 14.0381L14.6168 21.2398C14.6133 21.3961 14.7346 21.5255 14.8908 21.5382C14.9752 21.545 15.0582 21.5504 15.1407 21.5553C15.3135 21.565 15.4903 21.5694 15.6705 21.5694C16.1541 21.5694 16.6255 21.5323 17.0846 21.4576C17.5437 21.3834 17.9763 21.2687 18.3838 21.1139C18.7908 20.9591 19.165 20.7614 19.5072 20.5211C19.849 20.2804 20.1436 19.9933 20.3915 19.6589C20.639 19.3249 20.832 18.9426 20.9704 18.5134C21.1089 18.0838 21.1776 17.6018 21.1776 17.0672C21.1776 16.5018 21.0848 15.996 20.8983 15.5492C20.7117 15.1025 20.4519 14.7245 20.1176 14.415H20.1185ZM18.8169 17.514C18.809 17.7356 18.7678 17.95 18.6931 18.1585C18.6185 18.3669 18.5124 18.5554 18.3764 18.7258C18.2399 18.8957 18.0779 19.0388 17.8898 19.1555C17.8304 19.1921 17.7695 19.2248 17.7062 19.2531C17.5034 19.3444 17.2746 19.1882 17.2888 18.967L17.472 16.1429C17.4838 15.9613 17.6591 15.8309 17.8358 15.8763C17.9301 15.9003 18.0175 15.9335 18.0971 15.9759C18.266 16.0658 18.4049 16.1839 18.5144 16.3309C18.6239 16.4779 18.7025 16.6468 18.7506 16.8377C18.7987 17.0286 18.8203 17.2274 18.8169 17.4334V17.5135V17.514Z" fill="white"></path>
                                            <path d="M27.6219 14.9003C27.2973 14.5815 26.9055 14.3359 26.4469 14.164C25.9878 13.9922 25.4801 13.9062 24.9233 13.9062C24.5776 13.9062 24.2491 13.9541 23.9383 14.0493C23.627 14.145 23.3383 14.2783 23.0712 14.4502C22.8041 14.622 22.5635 14.8266 22.3484 15.0629C22.1334 15.2997 21.9497 15.5595 21.7985 15.8417C21.6468 16.1244 21.5304 16.4252 21.4499 16.744C21.3694 17.0628 21.3286 17.3885 21.3286 17.7205C21.3286 18.0525 21.3718 18.387 21.4582 18.7C21.5447 19.0129 21.6654 19.3064 21.8211 19.5793C21.9767 19.8522 22.1648 20.1008 22.3858 20.3239C22.6067 20.547 22.8532 20.7384 23.1262 20.8966C23.3987 21.0553 23.6914 21.1784 24.0046 21.2662C24.3174 21.3541 24.6469 21.3981 24.9925 21.3981C25.3382 21.3981 25.6878 21.3512 26.0065 21.2579C26.3251 21.1642 26.6202 21.0333 26.8908 20.8654C27.1613 20.6974 27.4054 20.4958 27.6224 20.2609C27.8389 20.0261 28.0235 19.7673 28.1753 19.4846C28.327 19.2019 28.4434 18.8997 28.5239 18.5769C28.6044 18.2542 28.6452 17.9192 28.6452 17.5716C28.6452 17.014 28.5558 16.5091 28.3771 16.0565C28.1983 15.6039 27.9469 15.2187 27.6224 14.8994L27.6219 14.9003ZM26.006 18.2083C25.952 18.365 25.8754 18.5032 25.7757 18.6238C25.6755 18.7444 25.5538 18.8396 25.4099 18.9104C25.266 18.9812 25.1035 19.0163 24.9233 19.0163C24.7431 19.0163 24.5845 18.9763 24.448 18.8962C24.3115 18.8162 24.1976 18.7112 24.1053 18.5813C24.013 18.4514 23.9442 18.3064 23.8981 18.1458C23.8519 17.9856 23.8288 17.825 23.8288 17.6649C23.8288 17.5047 23.8558 17.3372 23.9094 17.1864C23.9634 17.0355 24.041 16.9037 24.1426 16.7914C24.2442 16.6786 24.3665 16.5897 24.5084 16.5248C24.6503 16.4598 24.8118 16.4276 24.992 16.4276C25.1722 16.4276 25.3254 16.4647 25.4614 16.5394C25.5975 16.6141 25.7119 16.7113 25.8042 16.8319C25.8965 16.952 25.9662 17.0897 26.0143 17.2445C26.062 17.3992 26.0865 17.5584 26.0865 17.723C26.0865 17.8875 26.0595 18.053 26.006 18.2097V18.2083Z" fill="white"></path>
                                            <path d="M35.9376 16.8946C35.9347 16.731 35.7967 16.6021 35.6322 16.608C35.1535 16.6256 34.6772 16.6397 34.2039 16.6509C33.7232 16.6622 33.242 16.6754 32.7613 16.6905C32.6071 16.6954 32.4824 16.8184 32.4765 16.9717L32.4303 18.1186C32.4239 18.2827 32.5541 18.4204 32.7195 18.4228L33.4963 18.4355C33.6628 18.4385 33.7939 18.5776 33.785 18.7431C33.7801 18.8398 33.7295 18.9306 33.6446 18.9785C33.5641 19.0239 33.4752 19.0585 33.377 19.0825C33.2213 19.1206 33.0706 19.1396 32.9248 19.1396C32.7097 19.1396 32.5207 19.0957 32.3572 19.0078C32.1937 18.9199 32.0577 18.8047 31.9482 18.6611C31.8387 18.518 31.7572 18.354 31.7031 18.1685C31.6491 17.9834 31.6226 17.7915 31.6226 17.5928C31.6226 17.2759 31.6801 16.9913 31.7955 16.7393C31.9108 16.4874 32.067 16.2735 32.2649 16.0978C32.4622 15.922 32.695 15.7877 32.9616 15.694C33.2287 15.6002 33.5155 15.5533 33.8228 15.5533C34.0418 15.5533 34.2652 15.568 34.494 15.5963C34.608 15.6105 34.7199 15.6315 34.8309 15.6583C35.0047 15.7008 35.1736 15.5709 35.1864 15.3937L35.3067 13.7644C35.3155 13.6438 35.2497 13.529 35.1397 13.4778C35.0445 13.4333 34.9433 13.3943 34.8373 13.3596C34.6605 13.3025 34.4793 13.2576 34.2927 13.2248C34.1061 13.1926 33.9191 13.1697 33.731 13.156C33.543 13.1428 33.3662 13.136 33.2012 13.136C32.7598 13.136 32.3449 13.1956 31.957 13.3137C31.5691 13.4319 31.2121 13.5984 30.8856 13.8122C30.5591 14.0261 30.2674 14.2809 30.0101 14.5768C29.7529 14.8727 29.5348 15.1974 29.3566 15.5504C29.1779 15.9034 29.0404 16.2799 28.9446 16.6788C28.8489 17.0777 28.8008 17.4854 28.8008 17.9014C28.8008 18.4477 28.8965 18.9575 29.089 19.4311C29.281 19.9047 29.5471 20.3163 29.8869 20.6654C30.2267 21.015 30.6313 21.2889 31.0997 21.4876C31.5681 21.6863 32.0807 21.7855 32.638 21.7855C32.9262 21.7855 33.2292 21.7576 33.5484 21.7025C33.867 21.6468 34.1783 21.5643 34.4818 21.4534C34.7852 21.3426 35.0695 21.2035 35.3342 21.0355C35.5649 20.889 35.7643 20.7206 35.9307 20.5306C35.9779 20.4769 36.0014 20.4061 36 20.3344L35.9381 16.8941L35.9376 16.8946Z" fill="white"></path>
                                            <path d="M7.76689 6.44911C8.14988 7.10679 8.28883 7.27963 8.69294 7.55989C9.28068 6.77917 9.76678 6.64636 10.7365 7.0521C11.2094 7.24985 11.583 7.01988 11.9503 6.80065C12.3117 6.58435 12.6264 6.52967 12.8459 6.95396C13.0924 7.97247 12.2223 8.35331 11.7004 8.80348C12.8145 9.08032 12.9534 8.66482 13.1209 9.05933C13.1277 9.25365 12.4084 9.74875 12.0063 9.98067C11.6876 10.1643 11.3881 10.3864 11.0999 10.6164C10.8357 10.8268 10.8774 11.067 11.0738 11.3209C11.3144 11.632 11.53 11.9615 11.7745 12.3087C12.4384 11.9596 13.0909 11.8858 13.7081 12.3629C13.8471 12.4703 13.9796 12.606 14.0651 12.7564C14.1274 12.8653 14.1628 13.0538 14.1073 13.1451C14.0602 13.2232 13.8613 13.2525 13.7386 13.2359C12.6122 13.086 12.2734 13.2476 11.7951 14.2788C11.4254 15.0761 11.118 15.9018 10.7449 16.6971C10.3673 17.5008 9.81146 18.1258 8.92715 18.4431C8.21322 18.6995 7.96084 19.2746 8.18572 20.0051C8.31093 20.4113 8.50586 20.7965 8.68508 21.2291C8.34137 21.5665 7.96379 21.3507 7.73498 21.0973C7.4443 20.7751 7.21156 20.3625 7.07555 19.9494C6.78094 19.0544 6.45246 18.2195 5.73116 17.5408C5.16012 17.0033 4.94113 16.247 5.01331 15.4076C5.12968 15.6103 5.24604 15.8124 5.3629 16.015C5.85883 16.8739 6.52218 16.992 7.1109 16.2162C8.18179 14.8037 8.78623 13.2115 8.56429 11.403C8.53139 11.133 8.38311 10.8532 8.21911 10.6276C7.32989 9.40599 7.29356 8.03057 7.40993 6.62097C7.41926 6.41542 7.62793 6.27675 7.76738 6.44959L7.76689 6.44911Z" fill="white"></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_712_10220">
                                                <rect width="41" height="28" fill="white"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg></a>
                            </li>
                        </ul>

                    </div>
                </div>

            </div>





        </div>




    </div>
        </div>
  
      <div class="ipaddiv">  
        
       
        <link href="//headsupfortails.com/cdn/shop/t/937/assets/mobile-header-25March.css?v=138923477353870169611782735767" rel="stylesheet" type="text/css" media="all">
<div class="h_loc_annoucment">
   <a href="https://headsupfortails.com/collections/hpc-outlet"> Up to 60% Off – Limited Time!</a>
</div>

<div class="homeLocation">
    <div class="homeLoc_adrs mob_location">  
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M6.48162 11.7038C6.22806 12.2109 5.45087 12.0295 5.45087 11.4564L4.52318 7.47562L0.542396 6.54794C-0.032767 6.54794 -0.205934 5.76663 0.295014 5.51718L11.2046 0.062411C11.6416 -0.178786 12.1879 0.313916 11.9364 0.794249L6.48162 11.7038Z" fill="white"></path>
        </svg>
        <p data-location="122001" class="mob_loc_change h_location_withoutuser ">Location</p>
       <button class="mob_loc_change h_location_withoutuser ">
        ... Change
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none">
            <path d="M1.175 0.5L5 4.2085L8.825 0.5L10 1.6417L5 6.5L0 1.6417L1.175 0.5Z" fill="white"></path>
        </svg>
        </button>
    </div>
</div>



<div class="MSH_outer ">
	<div class="MSH_inner">
	   <div class="MSH_menuOuter">
	      <button type="button" class="MSH_newIcons openMenu"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Group_1410090664.svg?v=1774421166" alt="Mobile Menu Iocn"></button>
	   </div>

       

       
            <div class="MSH_searchOuter" style="position:relative;">
                <button type="button">
                Search for 'Wet Food'
                <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/search_1_d9b1a6fb-3617-4049-8f7f-418a001ac383.svg?v=1774421166" alt="search icon">
                </button>
            </div>
       

	   <div class="MSH_righIcons">
            
		   <div class="MSH_wishlistOuter">
            
                <a href="javascript:void(0)" onclick="handleKpAndShopifyLogin(window.location.pathname)" class="MSH_newIcons">
                    <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Vector_20.svg?v=1774421166" alt="wishlist icon">
                </a>
            
		   </div>
		   <div class="MSH_Cart MSH_newIcons cart-icon-bubble" id="cart-icon-bubbles" data-drawer-trigger="" aria-controls="drawer-name" aria-expanded="false" role="button" aria-haspopup="dialog">
		   		<img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Group_1410090601.svg?v=1774421165" alt="Cart Icon">
                
                    <div class="cart-count-bubble"> <span aria-hidden="true" class="flo-cart-icon-bubble"></span> </div>
                    <span class="visually-hidden">0</span>
               
		   </div>
		</div>

	</div>
</div>

    <style>
.HomeInnerPageBox{
    display: none;
    gap: 12px;
    padding: 2px 14px 14px 14px;
    box-sizing: border-box;
}
.HomeInnerPageBox a{
    width:calc(33.3% - 6px);
    border-radius: 16px;
    border: 1px solid #CAC8C8;
    background: #EFF0F2;
    color: #0F0F0F;
    text-align: center;
    font-family: Rubik;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    padding:12px 10px;
}
.HomeInnerPageBox a.active{
    background: #FF6D1F;
    color: #fff;
    border-color: #D45714;
    box-shadow: 0 1px 13.6px 0 rgba(255, 109, 31, 0.50);
}
.HomeInnerPageBox a span{
    
    background-repeat: no-repeat;
    padding-left: 16px;
    background-size: 14px;
    background-position: left;
}
.HomeInnerPageBox a#Page_AL span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/All_unselected_5f2410ae-476f-4077-9523-f3a63c098571.svg?v=1779867316);
    padding-left: 14px;
    background-size: 12px;
}
.HomeInnerPageBox a#Page_AL.active span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/All_selected_3ca6ae2b-b7cf-4e48-8b88-6f45b3b602e4.svg?v=1779867316);
}

.HomeInnerPageBox a#Page_DG span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Dogs_unselected_09e4cf2a-671b-4afb-a57b-760b1a5ec731.svg?v=1779867315);
}
.HomeInnerPageBox a#Page_DG.active span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Dogs_selected_4c583a9e-c2bc-4e45-8376-5cadb45e3624.svg?v=1779867316);
}

.HomeInnerPageBox a#Page_CT span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Cats_unselected_41d839b9-d0ca-40d0-9005-264cc58ef704.svg?v=1779867316);
}
.HomeInnerPageBox a#Page_CT.active span{
    background-image: url(https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Cats_selected_a32956ae-a94b-4dee-af83-6980bb920737.svg?v=1779867316);
}
@media(max-width:767px){
    .HomeInnerPageBox{
        display:flex;
    }
}
</style>
<div class="HomeInnerPageBox">
        <a href="/" class="active" id="Page_AL">
          <span>All</span>
        </a>
        <a href="https://headsupfortails.com/pages/dog-products" class="" id="Page_DG">
          <span>Dogs</span>
        </a>
        <a href="https://headsupfortails.com/pages/cat-products" class="" id="Page_CT">
          <span>Cats</span>
        </a>

</div>





      <link href="//headsupfortails.com/cdn/shop/t/937/assets/mobile-navigation-2025.css?v=61224000719218446441782735767" rel="stylesheet" type="text/css" media="all">
<div class="mh_overlay"></div>
<div class="mh_menu">
        <div class="mh_header">
            <a href="https://headsupfortails.com/collections/dog-treats-biscuits">Drool-worthy Treats!</a>
        </div>

        <!-- Root Menu -->
        <div class="mh_step active" data-level="1">
            <ul>
                
                        
                <li>
                    <div class="mh_item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/shop_for_dogs.svg?v=1757333563" class="mh_icon"> 
                        Shop for Dogs</div>
                    <ul>
                        
                         
                        <li>
                            <div class="mh_item">Dog Food </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/saras-wholesome-fresh-dog-food">Daily Meals<span>Homely Meals</span> </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dry-dog-food">Dry Food </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/wet-dog-food">Wet Food </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/gluten-and-grain-free-dog-food">Grain Free </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/all-puppy-food">Puppy Food </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/hypoallergenic-dog-food">Hypoallergenic </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-veterinary-food">Veterinary Food </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/food-toppers-gravy">Food Toppers &amp; Gravy </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-food">All Dog Food </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Grooming </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-brushes-combs">Brushes &amp; Combs </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dry-bath-wipes-perfume">Dry Bath, Wipes &amp; Perfume </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/ear-eye-pawcare">Ear, Eye &amp; PawCare </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-oral-dental-solutions">Oral Care </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-shampoos-conditioners">Shampoo &amp; Conditioner </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/tick-flea-solutions">Tick &amp; Flea Control </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-grooming">All Dog Grooming </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Treats </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-biscuits">Biscuits &amp; Snacks </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-chews">Soft &amp; Chewy </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/natural-treats">Natural Treats </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/puppy-treats">Puppy Treats </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/vegetarian-treats">Vegetarian Treats </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dental-chew">Dental Chew </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/grain-free-treats">Grain Free Treat </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-treats-biscuits">All Dog Treats </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Walk Essentials </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/collars">Collar </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-leashes">Leash </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/harnesses">Harness </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-name-tags">Name Tags </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/personalised-collars-and-leashes">Personalised  </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/collars-leashes-harnesses">All Walk Essentials </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Toys </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/balls">Balls </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/chew-toys">Chew Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/crinkle-dog-toys">Crinkle Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/fetch-tug-toys">Fetch Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/interactive-toys">Interactive Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/plush-toys">Plush Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/rope-toys">Rope Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/squeaker-toys">Squeaker Toys </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-toys">All Dog Toys </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Bedding </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/pet-mats">Mats </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-beds">Beds </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/personalised-bedding">Personalised Bedding </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-tents">Tents </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/blankets-cushions">Blankets &amp; Cushions </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-bedding">All Dog Bedding </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Clothing &amp; Accessories </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-t-shirts-and-shirts">T-Shirts &amp; Dresses </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-bow-ties-bandanas">Bow Ties &amp; Bandanas </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-raincoats">Raincoats </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/personalised-clothing">Personalised  </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-sweatshirts">Sweatshirts </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-sweaters">Sweaters </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-jackets">Jackets </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/shoes-socks">Shoes &amp; Socks </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/clothing-accessories">All Dog Clothing </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Bowls &amp; Diners </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-bowls">Bowls </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/diners">Diners </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/water-fountains-travel-bowls">Travel &amp; Fountain </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-bowls-feeders-food-mats">All Bowls &amp; Diners </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Health &amp; Hygiene </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-oral-care">Oral Care </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/supplements">Supplements </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/tick-flea-solutions">Tick &amp; Flea Control </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/pet-wellness">All Dog Health &amp; Hygiene </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Travel &amp; Supplies </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/pet-kennels-carriers">Crates &amp; Carriers </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/travel-aids">Travel Aids </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/travel-supplies">All Travel Supplies </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Dog Training Essentials </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/training-sport">Agility </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-training">All Training Essentials </a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dog-stain-odour-control">Stain &amp; Odour </a></div>
                                </li>
                                
                            </ul>
      
                           
                        </li>
                         
                        <li>
                            <div class="mh_item">Summer'26<span>New</span> </div>
                            <ul>
                                
                            </ul>
      
                           
                        </li>
                         
                          <div class="mh_item"><a href="https://headsupfortails.com/collections/gift-ideas-for-pet-lovers">Pet Lovers</a></div>
                    </ul>
                </li>
             

                            
                  
                        
                <li>
                    <div class="mh_item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/shop_for_cats.svg?v=1757333564" class="mh_icon"> Shop for Cats </div>
                    <ul>
                         
                        <li>
                            <div class="mh_item">Cat Food </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-dry-food">Dry Food</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/wet-cat-food">Wet Food</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/grain-free-cat-food">Grain Free Food</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/kitten-food">Kitten Food</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-veterinary-food">Veterinary Food</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-supplements">Supplements</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-food">All Cat Food</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Treats </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-crunchy-treats">Crunchy Treats</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/creamy-cat-treat">Creamy Treats</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-grain-free-treats">Grain Free Treats</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-chew-treats">Chew Treats</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-treats">All Cat Treats</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Litter &amp; Supplies </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-litter">Litter</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-toilets">Litter Trays</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-litter-scoop">Scooper</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-odour-control">Stain &amp; Odour</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-litter-accessories">All Litter &amp; Supplies</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Toys </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/catnip">Catnip Toys</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-interactive-toys">Interactive Toys</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-plush-toys">Plush Toys</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/teaser-wand-toys">Teaser &amp; Wands</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-toys">All Toys</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Trees, Beds &amp; Scratchers </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-beds">Beds</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-mats">Mats</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-tents">Tents</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-blankets-cushions">Blankets &amp; Cushions</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-trees">Trees &amp; Scratchers</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-ps-bed-mat">Personalised</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-beds-tents">All Beds &amp; Scratchers</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Bowls </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-bowls">Bowls</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-water-fountains-travel-bowls">Travel &amp; Fountain</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Clothing &amp; Accessories </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-collars">Collars</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-collars-harnesses">Leash &amp; Harness Set</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-t-shirts-dresses">T-Shirt &amp; Dresses</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-name-tags">Name Tags</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-bow-ties-bandanas">Bow Ties &amp; Bandanas</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="/collections/cat-sweaters">Sweaters</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-collars-accessories">All Collars &amp; Accessories</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Cat Grooming </div>
                            <ul>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-brushes-combs">Brushes &amp; Combs</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/dry-bath-wipes-perfume">Dry Bath, Wipes &amp; Perfume</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-ear-eye-pawcare">Ear, Eye &amp; PawCare</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-oral-care">Oral Care</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-shampoo-conditioner">Shampoo &amp; Conditioner</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-tick-flea">Tick &amp; Flea Control</a></div>
                                </li>
                                
                                <li>
                                    <div class="mh_item"><a href="https://headsupfortails.com/collections/cat-grooming">All Grooming</a></div>
                                </li>
                                
                            </ul>
                        </li>
                         
                        <li>
                            <div class="mh_item">Summer'26<span>New</span> </div>
                            <ul>
                                
                            </ul>
                        </li>
                         
                          
                            <div class="mh_item"><a href="https://headsupfortails.com/collections/pet-kennels-carriers">Cat Crates &amp; Carriers</a></div>
                            <!--<div class="mh_item"><a href="https://headsupfortails.com/collections/winter25-cat">Winter'25 <span>Trending</span></a></div>-->
                            <div class="mh_item"><a href="https://headsupfortails.com/collections/gift-ideas-for-pet-lovers">Pet Lovers</a></div>
                    </ul>
                    
                </li>
                   
                  
                        
                  
                        
                  
                        
                  

                   <li class="mobile_menu_brand">
                    <div class="mh_item">
                    <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/shop_by_brand_0181ec71-ed58-4a66-92c3-823d045479c4.svg?v=1765454202" class="mh_icon">
                    Shop by Brands
                    </div>
                    <ul class="Mobi_Brands_Menu_New">
    <li>
      <ol class="vertical">
        
        

        
        
        
        

        
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="A">A</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="B">B</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="C">C</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="D">D</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="E">E</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="F">F</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="G">G</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="H">H</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="I">I</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="J">J</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="K">K</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="L">L</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="M">M</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="N">N</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="O">O</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="P">P</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="R">R</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="S">S</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="T">T</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="V">V</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="W">W</a>
            </li>
          
        
          
            <li>
              <a href="javascript:void(0);" data-jump-to="Z">Z</a>
            </li>
          
        
      </ol>
    </li>

    <li>
      <ol class="brand-text">
        
        
          
          
            <li class="brand-alpha-list__item" data-letter="A">
              <a href="https://headsupfortails.com/collections/acana-dog-food-cat-food">Acana</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="A">
              <a href="https://headsupfortails.com/collections/aeolus">Aeolus</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="A">
              <a href="https://headsupfortails.com/collections/andis">Andis</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="A">
              <a href="https://headsupfortails.com/collections/applaws">Applaws</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="A">
              <a href="https://headsupfortails.com/collections/arden-grange">Arden Grange</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/back-in-the-day">Back In the Day</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/barkbutler-toys">Barkbutler</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bayer">Bayer</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/beaphar">Beaphar</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bellotta">Bellotta</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bio-groom">Bio-Groom</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/black-decker-toys">Black+Decker</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bramton">Bramton</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bravecto">Bravecto</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="B">
              <a href="https://headsupfortails.com/collections/bubble-up">Bubble Up</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/canine-craving">Canine Craving</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/canine-creek">Canine Creek</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/cats-best">Cats Best</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/chappi">Chappi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/chip-chops">Chip Chops</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/chuckit">Chuckit!</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="C">
              <a href="https://headsupfortails.com/collections/corise">Corise</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="D">
              <a href="https://headsupfortails.com/collections/dash-dog">Dash Dog</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="D">
              <a href="https://headsupfortails.com/collections/dogaholic">Dogaholic</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="D">
              <a href="https://headsupfortails.com/collections/drools">Drools</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="E">
              <a href="https://headsupfortails.com/collections/earthbath">Earthbath</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="E">
              <a href="https://headsupfortails.com/collections/elanco">Elanco</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="E">
              <a href="https://headsupfortails.com/collections/emily-pets">Emily Pets</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/farmina">Farmina</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/first-bark">First Bark</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/flexi">Flexi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/fofos-toys">FOFOS</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/forcans">Forcans</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/frontline">Frontline</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="F">
              <a href="https://headsupfortails.com/collections/furlicks">Furlicks</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="G">
              <a href="https://headsupfortails.com/collections/gigwi">GiGwi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="G">
              <a href="https://headsupfortails.com/collections/gnawlers">Gnawlers</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="G">
              <a href="https://headsupfortails.com/collections/goodies">Goodies</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/happi-doggy">Happi Doggy</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/happi-skippi">Happi Skippi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/brand-happy-sushi">Happy Sushi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/hasbro">Hasbro</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/heads-up-for-tails">Hyderabad Persian Cats</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/hearty-dog-food">Hearty</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/himalaya">Himalaya</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/holy-paws">Holy Paws</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="H">
              <a href="https://headsupfortails.com/collections/hydra">Hydra</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="I">
              <a href="https://headsupfortails.com/collections/intas">Intas</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="I">
              <a href="https://headsupfortails.com/collections/intersand">Intersand</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="I">
              <a href="https://headsupfortails.com/collections/isle-of-dogs">Isle of Dogs</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="J">
              <a href="https://headsupfortails.com/collections/jerhigh">JerHigh</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="J">
              <a href="https://headsupfortails.com/collections/joyser">JOYSER</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="J">
              <a href="https://headsupfortails.com/collections/jw-pet">JW Pet</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="K">
              <a href="https://headsupfortails.com/collections/kennel-kitchen">Kennel Kitchen</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="K">
              <a href="https://headsupfortails.com/collections/kittos">Kittos</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="K">
              <a href="https://headsupfortails.com/collections/kitty-treats">Kitty Treats</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="K">
              <a href="https://headsupfortails.com/collections/kong">KONG</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="L">
              <a href="https://headsupfortails.com/collections/lafk9">LAFK9</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="L">
              <a href="https://headsupfortails.com/collections/little-bigpaw-dog-food-cat-food">Little BigPaw</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="M">
              <a href="https://headsupfortails.com/collections/mankind">Mankind</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="M">
              <a href="https://headsupfortails.com/collections/me-o">Me-O</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="M">
              <a href="https://headsupfortails.com/collections/meowsi">Meowsi</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="M">
              <a href="https://headsupfortails.com/collections/m-pets">M-Pets</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="M">
              <a href="https://headsupfortails.com/collections/my-beau">My Beau</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/natural-remedies">Natural Remedies</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/neo-kumfurt">Neo Kumfurt</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nerf">NERF</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nexgard">NexGard</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nurture-pro">Nurture Pro</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nutrapet">Nutrapet</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nutrimeow">NutriMeow</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="N">
              <a href="https://headsupfortails.com/collections/nutriwag">NutriWag</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="O">
              <a href="https://headsupfortails.com/collections/opus-pet">Opus Pet</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="O">
              <a href="https://headsupfortails.com/collections/orijen-dog-food-cat-food">Orijen</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="O">
              <a href="https://headsupfortails.com/collections/outward-hound">Outward Hound</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="O">
              <a href="https://headsupfortails.com/collections/oxbow">Oxbow</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/paws-for-earth">Paws For Earth</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/paws-for-greens">Paws For Greens</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/pedigree">Pedigree</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/petcare">PETCARE</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/petkin">Petkin</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/petmate">Petmate</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/petsport">Petsport</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/petstages">Petstages</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/brand-pow">Pow</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/pup-ice">Pup Ice</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/puppia">Puppia</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/purepet">Purepet</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="P">
              <a href="https://headsupfortails.com/collections/purina">Purina</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="R">
              <a href="https://headsupfortails.com/collections/rena">Rena</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="R">
              <a href="https://headsupfortails.com/collections/royal-canin-dog-food-cat-food">Royal Canin</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="R">
              <a href="https://headsupfortails.com/collections/ruffwear">Ruffwear</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/san-coat">San Coat</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/saras-products">Sara's</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/sava-vet">Savavet</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/savic">Savic</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/schesir">Schesir</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/scientific-remedies">Scientific Remedies</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/sheba">Sheba</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/signature">Signature</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/simple-solution">Simple Solution</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/solano-pet-care">Solano Pet Care</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="S">
              <a href="https://headsupfortails.com/collections/super">SUPER</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/tlc-products">Tail Lovers Company</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/taste-of-the-wild">Taste Of The Wild</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/temptations">Temptations</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/trimz">Trimz</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/trixie">Trixie</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/tropiclean">TropiClean</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/truelove-products">Truelove</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="T">
              <a href="https://headsupfortails.com/collections/twistix">Twistix</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="V">
              <a href="https://headsupfortails.com/collections/vetoquinol">Vetoquinol</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="V">
              <a href="https://headsupfortails.com/collections/vetrite">VetRite</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="V">
              <a href="https://headsupfortails.com/collections/virbac">Virbac</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="V">
              <a href="https://headsupfortails.com/collections/vivaldis">Vivaldis</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="V">
              <a href="https://headsupfortails.com/collections/vivaldis-rx">Vivaldis RX</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="W">
              <a href="https://headsupfortails.com/collections/wahl">Wahl</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="W">
              <a href="https://headsupfortails.com/collections/whiskas">Whiskas</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="Z">
              <a href="https://headsupfortails.com/collections/zeus">Zeus</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="Z">
              <a href="https://headsupfortails.com/collections/zippy-paws">Zippy Paws</a>
            </li>
        
          
          
            <li class="brand-alpha-list__item" data-letter="Z">
              <a href="https://headsupfortails.com/collections/zoetis">Zoetis</a>
            </li>
        
      </ol>
    </li>
  </ul>


                </li>
               <!-- <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/collections/winter-collection-clothing"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/winter.svg?v=1763710864" class="mh_icon">Winter'25 <span class="mh_tag">NEW</span></a>
                    </div>
                </li>-->
                <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/collections/saras-wholesome-fresh-dog-food"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/fresh_meals.svg?v=1766062768" class="mh_icon">Fresh Food for Dogs</a>
                    </div>
                </li>
                <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/collections/meowsi"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/complete_meals_for_cats.svg?v=1766148720" class="mh_icon">Complete Meals for Cats</a>
                    </div>
                </li>

              

               <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/collections/hpc-outlet"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_outlet_sale.svg?v=1757333563" class="mh_icon"> Offer Zone
                     <span class="mh_tag">60% Off</span></a> </div>
                </li>
                               


        
               
                



                <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/pages/pet-spa"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_spa.svg?v=1757333564" class="mh_icon"> HPC Spa <span class="mh_tag">App Exclusive</span></a>
                    </div>
                </li>

                 <li>
                    <div class="mh_item">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/hpc_hub.svg?v=1757333563" class="mh_icon"> 
                        HPC Hub 
                    </div>

                      <ul>
                                 
                                          
                                          
                                
                                <li>
                                 <div class="mh_hub_menu">
                                        <a href="https://petadoption.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Adopt_a_Pet.webp?v=1757411589" alt="Find your forever friend and give them a loving home.">

                                          <div class="mh_hubmenuright">
                                            <p class="mh_hub_heading">Adopt a Pet</p>
                                            <p>Find your forever friend and give them a loving home.</p>
                                          </div>
                                        </a>

                                      </div>
                                </li>
                                
                            
                                          
                                          
                                
                                <li>
                                 <div class="mh_hub_menu">
                                        <a href="https://foundation.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/HPC_Foundation_d4f708b3-22bb-434c-b411-a13529d324da.webp?v=1757411589" alt="Creating a better world for animals in need, one step at a time.">

                                          <div class="mh_hubmenuright">
                                            <p class="mh_hub_heading">HPC Foundation</p>
                                            <p>Creating a better world for animals in need, one step at a time.</p>
                                          </div>
                                        </a>

                                      </div>
                                </li>
                                
                            
                                          
                                          
                                
                                <li>
                                 <div class="mh_hub_menu">
                                        <a href="https://headsupfortails.com/pages/learn-with-hpc">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Learn_With_HPC_e0fe8df1-9456-47ef-a255-78bec3f3acae.webp?v=1757411589" alt="Expert tips and guides for happy, healthy pets.">

                                          <div class="mh_hubmenuright">
                                            <p class="mh_hub_heading">Learn With HPC</p>
                                            <p>Expert tips and guides for happy, healthy pets.</p>
                                          </div>
                                        </a>

                                      </div>
                                </li>
                                
                            
                                          
                                          
                                
                                <li>
                                 <div class="mh_hub_menu">
                                        <a href="https://stores.headsupfortails.com/">
                                          <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Store_Spa_Locator.webp?v=1757411589" alt="Discover HPC stores and pet spas near you.">

                                          <div class="mh_hubmenuright">
                                            <p class="mh_hub_heading">Store &amp; Spa Locator</p>
                                            <p>Discover HPC stores and pet spas near you.</p>
                                          </div>
                                        </a>

                                      </div>
                                </li>
                                
                            
                                
                            </ul>

                </li>


                 <li>
                    <div class="mh_item"><a href="https://stores.headsupfortails.com/"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/store_spa_locator.svg?v=1757333565" class="mh_icon">Store &amp; Spa Locator </a>
                    </div>
                </li>

                 <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/pages/become-a-heads-up-for-tails-franchise">
                        <img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/become_a_franchisee.svg?v=1757333563" class="mh_icon">Become a Franchisee</a>
                    </div>
                </li>

                 <li>
                    <div class="mh_item"><a href="https://headsupfortails.com/pages/birthday-club"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/birthday_club.svg?v=1757333563" class="mh_icon">Join our Birthday Club </a>
                    </div>
                </li>

                 <li>
                    <div class="mh_item"><a href="http://petadoption.headsupfortails.com/" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0086/0795/7054/files/adopt_joy.svg?v=1768828420" class="mh_icon">Adopt Joy <span class="mh_tag">NEW</span></a>
                    </div>
                </li>
            </ul>




            <div class="mh_top_menu_right">
                        <ul>
                            <li>
                                <a href="https://headsupfortails.com/pages/saras">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <rect width="41" height="28" rx="5" fill="#0F2242"></rect>
                                        <path d="M6.45094 20.9997C5.90468 20.9997 5.45169 20.9023 5.09253 20.7074C4.73309 20.5125 4.46502 20.2579 4.28804 19.9439C4.11078 19.63 4.02243 19.2957 4.02243 18.9415C4.02243 18.5616 4.08808 18.1847 4.21965 17.8096C4.35123 17.4352 4.54216 17.1108 4.79273 16.8376C5.04329 16.5642 5.34036 16.3353 5.68448 16.1503C6.02859 15.9655 6.36013 15.8733 6.6788 15.8733C6.92663 15.8733 7.14547 15.9505 7.33531 16.1048C7.52515 16.2592 7.62006 16.3947 7.62006 16.5113C7.62006 16.5973 7.54156 16.6605 7.38482 16.701C6.72175 16.8732 6.15278 17.1946 5.67709 17.6654C5.31273 18.03 5.13083 18.4401 5.13083 18.8958C5.13083 19.2248 5.2572 19.5046 5.51023 19.7351C5.76298 19.9653 6.09944 20.0805 6.5196 20.0805C6.88396 20.0805 7.25434 19.9478 7.63155 19.682C8.00822 19.4162 8.3258 19.0705 8.58403 18.6454C8.84198 18.22 8.97109 17.7645 8.97109 17.2783C8.97109 16.7873 8.86496 16.372 8.65241 16.0328C8.44015 15.6937 8.16414 15.3961 7.82522 15.1405C7.48603 14.8851 7.12167 14.6404 6.73242 14.4074C6.39842 14.2049 6.07072 13.9897 5.74958 13.762C5.42817 13.5342 5.13602 13.2723 4.87287 12.9758C4.60973 12.6796 4.39855 12.3303 4.23908 11.9277C4.0796 11.5253 4 11.0479 4 10.4961C4 9.67596 4.18327 8.92538 4.55037 8.24433C4.91719 7.56356 5.42434 7.01911 6.07209 6.61152C6.71901 6.20393 7.46524 6 8.31049 6C9.04905 6 9.63471 6.18367 10.0675 6.55075C10.4999 6.91783 10.7163 7.48609 10.7163 8.25556C10.7163 8.58486 10.6608 8.92264 10.5494 9.26946C10.4381 9.61628 10.2814 9.90616 10.0789 10.1391C9.85108 10.3923 9.58301 10.5191 9.27445 10.5191C8.9659 10.5191 8.80396 10.4484 8.80396 10.3064C8.80396 10.2557 8.83158 10.1876 8.88739 10.1013C9.09501 9.77751 9.25558 9.43562 9.36937 9.07621C9.48316 8.7168 9.54006 8.39023 9.54006 8.09652C9.54006 7.77762 9.46675 7.50799 9.32013 7.28764C9.17324 7.06756 8.94319 6.95724 8.62944 6.95724C8.17919 6.95724 7.74644 7.10287 7.33175 7.39385C6.91679 7.6851 6.57787 8.0571 6.31472 8.5104C6.05184 8.96343 5.92 9.43315 5.92 9.9193C5.92 10.446 6.03133 10.9001 6.25399 11.2825C6.47666 11.6646 6.76114 12.0076 7.10772 12.3115C7.4543 12.615 7.82522 12.9065 8.21967 13.1849C8.9886 13.7215 9.55784 14.2101 9.92712 14.6508C10.4482 15.2735 10.7089 16.0025 10.7089 16.8379C10.7089 17.3492 10.6014 17.8518 10.3864 18.3453C10.1714 18.8392 9.87159 19.2845 9.48699 19.6823C9.10239 20.0797 8.65077 20.3986 8.13241 20.6392C7.6135 20.8796 7.05328 21 6.45122 21" fill="#F5DBC0"></path>
                                        <path d="M16.7697 20.8204C15.7576 20.8204 15.1883 19.7851 15.062 17.7144C14.8543 18.4184 14.6268 18.9979 14.3789 19.4534C13.9489 20.2332 13.4275 20.623 12.8156 20.623C12.4767 20.623 12.2136 20.5357 12.0262 20.3613C11.8391 20.1864 11.7064 19.9625 11.6276 19.6891C11.5494 19.4156 11.51 19.1372 11.51 18.8536C11.51 18.4688 11.5379 18.0447 11.5934 17.5816C11.649 17.1182 11.739 16.6599 11.8629 16.2069C11.9868 15.7539 12.1526 15.3386 12.3599 14.9614C12.5673 14.5842 12.8241 14.2806 13.1302 14.0499C13.4363 13.8197 13.7968 13.7044 14.2118 13.7044C14.6065 13.7044 14.9454 13.8892 15.2288 14.2588C15.2644 14.112 15.3175 13.9905 15.3883 13.8941C15.5604 13.6664 15.8741 13.5522 16.3293 13.5522C16.648 13.5522 16.8745 13.598 17.0085 13.6891C17.1425 13.7803 17.2098 13.9294 17.2098 14.1372C17.2098 14.2284 17.2022 14.3296 17.1868 14.4411C17.1614 14.608 17.1209 14.965 17.0654 15.5119C16.939 16.7525 16.8758 17.7904 16.8758 18.6256C16.8758 18.7726 16.8821 19.0014 16.8947 19.3129C16.9073 19.6242 16.9768 19.7799 17.1034 19.7799C17.3362 19.7799 17.6699 19.2864 18.1051 18.299C18.4238 17.5698 18.7072 16.8053 18.9553 16.0054C19.0007 15.8639 19.0995 15.7927 19.2513 15.7927C19.3776 15.7927 19.4739 15.836 19.5396 15.9219C19.5801 15.9775 19.6003 16.0407 19.6003 16.1116C19.6003 16.1927 19.4485 16.6687 19.1449 17.5394C18.3809 19.7268 17.589 20.8204 16.7694 20.8204M13.43 19.2637C13.5616 19.2637 13.7208 19.0715 13.9082 18.6864C14.0953 18.3015 14.2788 17.8498 14.4585 17.3309C14.638 16.8119 14.7898 16.3295 14.914 15.8842C15.0379 15.4385 15.1049 15.1347 15.115 14.9726C15.0795 14.9119 15.0212 14.8549 14.9405 14.8016C14.8595 14.7485 14.7736 14.7216 14.6826 14.7216C14.232 14.7216 13.8652 15.1799 13.5821 16.0963C13.3291 16.9164 13.2027 17.8102 13.2027 18.7773C13.2027 19.1014 13.2787 19.2634 13.4306 19.2634" fill="#F5DBC0"></path>
                                        <path d="M21.9037 20.8203C21.3117 20.8203 20.8678 20.5964 20.5718 20.1483C20.2758 19.7002 20.1278 19.084 20.1278 18.299C20.1278 17.8738 20.1809 17.3496 20.2873 16.7269C20.3934 16.1042 20.5075 15.5904 20.629 15.185C20.3759 15.1143 20.1407 15.0232 19.9232 14.9115C19.8067 15.4228 19.6904 15.866 19.5742 16.2405C19.5285 16.3875 19.4322 16.4608 19.2856 16.4608C19.1592 16.4608 19.0629 16.4151 18.9973 16.324C18.9568 16.2684 18.9365 16.2076 18.9365 16.1417C18.9365 16.1012 18.9442 16.0554 18.9593 16.0048C19.096 15.6049 19.2098 15.0963 19.3009 14.4782C18.9519 14.1593 18.7773 13.772 18.7773 13.3162V13.0124C18.7773 12.7389 18.8433 12.5604 18.9746 12.4769C19.1061 12.3934 19.296 12.3516 19.5438 12.3516C19.645 12.3516 19.7487 12.3606 19.8548 12.3781C19.961 12.3959 20.0485 12.4351 20.1166 12.4958C20.1847 12.5566 20.2192 12.6502 20.2192 12.7769C20.2192 13.1974 20.1735 13.6326 20.0824 14.0832C20.3655 14.4122 20.8286 14.6452 21.4712 14.782C21.8405 14.8579 22.1088 14.9643 22.2757 15.1009C22.387 15.1918 22.4425 15.3489 22.4425 15.5718C22.4425 15.7387 22.4045 15.9947 22.3287 16.3388C22.0908 17.4476 21.972 18.3512 21.972 19.0501C21.972 19.5362 22.0607 19.779 22.2377 19.779C22.4702 19.779 22.8042 19.2855 23.2394 18.2981C23.5581 17.5689 23.839 16.8046 24.0819 16.0045C24.1224 15.863 24.2236 15.7921 24.3855 15.7921C24.507 15.7921 24.6005 15.8354 24.6664 15.9213C24.7069 15.9821 24.7272 16.0478 24.7272 16.1187C24.7272 16.1945 24.5781 16.6681 24.2794 17.5388C23.5154 19.7259 22.7237 20.8198 21.9039 20.8198" fill="#F5DBC0"></path>
                                        <path d="M28.9203 20.8204C27.9082 20.8204 27.339 19.7851 27.2126 17.7144C27.005 18.4184 26.7774 18.9979 26.5296 19.4534C26.0996 20.2332 25.5782 20.623 24.9663 20.623C24.6273 20.623 24.3642 20.5357 24.1768 20.3613C23.9897 20.1864 23.857 19.9625 23.7783 19.6891C23.7 19.4156 23.6606 19.1372 23.6606 18.8536C23.6606 18.4688 23.6885 18.0447 23.7441 17.5816C23.7996 17.1182 23.8896 16.6599 24.0135 16.2069C24.1374 15.7539 24.3032 15.3386 24.5105 14.9614C24.7179 14.5842 24.9747 14.2806 25.2808 14.0499C25.5869 13.8197 25.9475 13.7044 26.3624 13.7044C26.7571 13.7044 27.0961 13.8892 27.3795 14.2588C27.415 14.112 27.4681 13.9905 27.5389 13.8941C27.711 13.6664 28.0247 13.5522 28.4802 13.5522C28.7989 13.5522 29.0254 13.598 29.1594 13.6891C29.2934 13.7803 29.3607 13.9294 29.3607 14.1372C29.3607 14.2284 29.3531 14.3296 29.3378 14.4411C29.3123 14.608 29.2718 14.965 29.2163 15.5119C29.0899 16.7525 29.0267 17.7904 29.0267 18.6256C29.0267 18.7726 29.033 19.0014 29.0456 19.3129C29.0582 19.6242 29.1277 19.7799 29.2543 19.7799C29.4871 19.7799 29.8208 19.2864 30.256 18.299C30.5747 17.5698 30.8581 16.8053 31.1062 16.0054C31.1516 15.8639 31.2504 15.7927 31.4022 15.7927C31.5286 15.7927 31.6248 15.836 31.6905 15.9219C31.731 15.9775 31.7512 16.0407 31.7512 16.1116C31.7512 16.1927 31.5994 16.6687 31.2958 17.5394C30.5318 19.7268 29.7399 20.8204 28.9203 20.8204ZM25.5809 19.2637C25.7125 19.2637 25.8717 19.0715 26.0591 18.6864C26.2462 18.3015 26.4297 17.8498 26.6094 17.3309C26.7889 16.8119 26.9407 16.3295 27.0649 15.8842C27.1888 15.4385 27.2558 15.1347 27.2659 14.9726C27.2304 14.9119 27.1721 14.8549 27.0914 14.8016C27.0104 14.7485 26.9246 14.7216 26.8335 14.7216C26.3829 14.7216 26.0161 15.1799 25.733 16.0963C25.48 16.9164 25.3536 17.8102 25.3536 18.7773C25.3536 19.1014 25.4296 19.2634 25.5815 19.2634" fill="#F5DBC0"></path>
                                        <path d="M31.6373 13.2101C31.5208 13.2101 31.4272 13.1797 31.3564 13.1189C31.3159 13.0836 31.2957 13.0406 31.2957 12.9897C31.2957 12.9443 31.311 12.8988 31.3411 12.8531C31.4322 12.7162 31.5284 12.5443 31.6294 12.3366C31.8824 11.8151 32.0091 11.3317 32.0091 10.8858C32.0091 10.7845 32.0039 10.7112 31.9937 10.6657C31.9735 10.585 31.9177 10.5365 31.8266 10.5215C31.4929 10.4757 31.3257 10.2302 31.3257 9.78457C31.3257 9.50126 31.3725 9.2872 31.4661 9.14267C31.5596 8.99841 31.6846 8.90342 31.8416 8.85798C31.9987 8.81227 32.1707 8.78955 32.3578 8.78955C32.7019 8.78955 32.9309 8.88563 33.0447 9.07806C33.1588 9.2705 33.2156 9.54642 33.2156 9.90583C33.2156 10.1741 33.1689 10.4944 33.0753 10.8666C32.9815 11.2389 32.859 11.6022 32.7071 11.9566C32.5553 12.3111 32.3857 12.6087 32.1986 12.849C32.0115 13.0893 31.8241 13.2098 31.637 13.2098" fill="#F5DBC0"></path>
                                        <path d="M34.4557 20.95C34.1318 20.95 33.8599 20.8386 33.64 20.6158C33.4198 20.393 33.3098 20.1121 33.3098 19.7727C33.3098 19.2411 33.5475 18.7829 34.0232 18.398L34.2584 18.2157C34.1523 18.0082 34.0358 17.8007 33.9094 17.593C33.7423 17.3097 33.5817 17.0209 33.4274 16.7274C33.2731 16.4337 33.1454 16.14 33.0439 15.8466C32.9427 15.5528 32.8921 15.2591 32.8921 14.9657C32.8921 14.2668 33.083 13.7454 33.4652 13.4013C33.847 13.0569 34.2937 12.8848 34.8047 12.8848C34.8958 12.8848 34.997 12.8938 35.1083 12.9113C35.2197 12.9291 35.3157 12.9617 35.3966 13.0099C35.4776 13.058 35.5181 13.13 35.5181 13.2264C35.5181 13.444 35.3436 13.5683 34.9945 13.5984C34.5544 13.634 34.3342 13.8365 34.3342 14.2061C34.3342 14.54 34.4012 14.8795 34.5353 15.2238C34.6693 15.5682 34.8277 15.9226 35.0096 16.287C35.1816 16.6209 35.3408 16.968 35.4877 17.3274C35.6141 17.2212 35.7408 17.1098 35.8674 16.9935C36.2416 16.6439 36.5226 16.1759 36.7097 15.5884L36.8007 15.2846C36.8412 15.1431 36.9424 15.0722 37.1044 15.0722C37.2308 15.0722 37.3243 15.1151 37.385 15.2014C37.4255 15.2621 37.4458 15.3278 37.4458 15.3987C37.4458 15.4442 37.4332 15.5077 37.4077 15.5884C37.1397 16.4088 36.7802 17.0441 36.33 17.4947C36.1276 17.6973 35.9279 17.882 35.7304 18.049C35.8567 18.4845 35.9199 18.9222 35.9199 19.3629C35.9199 19.8086 35.7908 20.1844 35.5329 20.4907C35.2746 20.797 34.9155 20.9503 34.4551 20.9503M34.4931 20.3122C34.7057 20.3122 34.8118 20.1603 34.8118 19.8567C34.8118 19.5529 34.741 19.2365 34.5993 18.9074C34.311 19.1656 34.1668 19.4617 34.1668 19.796C34.1668 19.9227 34.1972 20.0404 34.2579 20.1491C34.3186 20.258 34.3968 20.3122 34.4931 20.3122Z" fill="#F5DBC0"></path>
                                    </svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/hearty">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <rect width="41" height="28" rx="5" fill="#86081A"></rect>
                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.2621 19.5881L10.3339 19.5838L10.4079 19.5758L10.4834 19.5643L10.5617 19.5491L10.6421 19.5303L10.7248 19.5071L10.8103 19.4811L10.8972 19.4514L10.9863 19.4182L11.0775 19.3813L11.1709 19.3408L11.1788 19.3364L11.2363 19.3025L11.2909 19.2656L11.3419 19.2287L11.3908 19.1896L11.4353 19.1491L11.477 19.1079L11.5136 19.0667L11.5467 19.0269L11.5776 18.9871L11.6049 18.9488L11.6286 18.9105L11.6487 18.8729L11.6652 18.836L11.6789 18.7998L11.6889 18.7651L11.6939 18.7347V18.7253L11.6961 18.7V18.6892L11.6932 18.6653L11.6918 18.6552L11.6875 18.6371L11.6832 18.6255V18.6234L11.6753 18.6082L11.6688 18.5981L11.6674 18.5959L11.6573 18.5829L11.6494 18.5735L11.6429 18.5684L11.6307 18.559L11.6207 18.5525L11.6171 18.5503L11.602 18.5438L11.5905 18.5402H11.5883L11.5711 18.5359L11.5603 18.5337L11.5402 18.5322H11.5287L11.5172 18.5351L11.5057 18.5388L11.4964 18.5431L11.4267 18.5872L11.3592 18.6277L11.2938 18.6646L11.2313 18.6986L11.1709 18.729L11.1134 18.7557L11.0574 18.7796L11.005 18.7998L10.9547 18.8165L10.9072 18.8302L10.862 18.8411L10.8196 18.8483L10.7794 18.8526L10.7427 18.8541L10.7011 18.8526L10.6623 18.8483L10.6256 18.8418L10.5926 18.8324L10.5624 18.8208L10.5344 18.8063L10.5085 18.7897L10.4848 18.7709L10.4632 18.7499L10.4431 18.7253L10.4252 18.6979L10.4086 18.6668L10.3921 18.6284L10.377 18.5865L10.3641 18.5409L10.3526 18.4918L10.344 18.439L10.3368 18.3825L10.3325 18.3225L10.3296 18.2589V18.1916L10.331 18.1215L10.3354 18.047L10.3433 17.9407L10.3548 17.8315L10.3691 17.7194L10.3857 17.6037L10.4058 17.4858L10.428 17.3643L10.4532 17.2399L10.4805 17.1126L10.515 16.9636L10.5523 16.8125L10.5926 16.6599L10.6357 16.5037L10.6809 16.346L10.7298 16.1862L10.7801 16.0235L10.8541 15.7957L10.9281 15.5715L11.0028 15.3509L11.0782 15.1339L11.1544 14.9199L11.2083 14.7694L11.2614 14.6233L11.3139 14.4802L11.3656 14.3406L11.4166 14.2046L11.4669 14.0723L11.5158 13.9443L11.5488 13.8568L11.5819 13.7729L11.6128 13.6919L11.6422 13.6152L11.6702 13.5414L11.6961 13.4706L11.7205 13.404L11.7442 13.3404L11.7658 13.2804L11.7859 13.2247L11.8175 13.1401L11.8506 13.0526L11.8858 12.9622L11.9231 12.8681L11.9619 12.7712L12.0036 12.6714L12.0474 12.568L12.0927 12.461L12.1861 12.2426L12.2809 12.0191L12.3765 11.7913L12.4735 11.5577L12.6028 11.2438L12.7285 10.93L12.8499 10.6154L12.9074 10.4592L12.9635 10.3066L13.0173 10.1561L13.0676 10.0086L13.1172 9.86323L13.1639 9.71859L13.1876 9.62819L13.207 9.53924L13.2228 9.44956L13.2336 9.35916L13.2379 9.29769V9.23767L13.2336 9.17764L13.2242 9.12051L13.2106 9.0641L13.1919 9.00986L13.1718 8.9643L13.1474 8.92018L13.1186 8.87896L13.0856 8.84063L13.0489 8.80591L13.0087 8.77337L12.9656 8.74444L12.9275 8.72275L12.8859 8.70394L12.8413 8.68803L12.7939 8.67429L12.7429 8.66272L12.689 8.6526L12.6315 8.64464L12.5719 8.63813L12.5072 8.63452H12.439L12.3714 8.63596L12.3054 8.64247L12.2414 8.6526L12.1782 8.66634L12.1164 8.68442L12.056 8.70539L11.9979 8.73143L11.9418 8.76035L11.8728 8.80085L11.806 8.84497L11.7421 8.89198L11.6789 8.94188L11.6192 8.99467L11.5618 9.05108L11.5064 9.10966L11.4439 9.18198L11.3843 9.25719L11.3268 9.33674L11.2715 9.41919L11.2191 9.50525L11.1702 9.5942L11.0998 9.72944L11.0344 9.8654L10.9726 10.0021L10.9151 10.1388L10.862 10.2646L10.8081 10.3955L10.7521 10.5308L10.696 10.6711L10.64 10.815L10.5825 10.9647L10.4697 11.2677L10.3583 11.5729L10.2499 11.8817L10.1443 12.1905L10.0422 12.4957L9.94309 12.7987L9.89423 12.9477L9.84753 13.0931L9.80299 13.2348L9.76132 13.3729L9.72108 13.5067L9.71103 13.5414L9.69809 13.5328L9.59895 13.472L9.49693 13.4142L9.39131 13.3592L9.28211 13.3071L9.16931 13.2579L9.05292 13.2117L8.91498 13.161L8.7756 13.114L8.63263 13.0706L8.48894 13.0301L8.34238 12.9932L8.19438 12.96L8.04494 12.9303L7.89478 12.9043L7.74391 12.8812L7.59232 12.8624L7.44 12.8472L7.28697 12.8349L7.10521 12.824L6.92487 12.8153L6.74742 12.8088L6.5714 12.8052H6.49812L6.51967 12.7423L6.57643 12.5883L6.63462 12.4386L6.69569 12.2925L6.75891 12.15L6.82429 12.0111L6.90548 11.8491L6.98738 11.6915L7.06857 11.5374L7.15119 11.3877L7.23381 11.2438L7.31643 11.1021L7.39905 10.9639L7.48239 10.8294L7.56501 10.7L7.64835 10.5727L7.71661 10.4678L7.7827 10.3651L7.84593 10.2661L7.90628 10.1684L7.96375 10.0737L8.0162 9.98401L8.0514 9.93411L8.08589 9.8777L8.1175 9.81912L8.14624 9.75765L8.1721 9.69401L8.19438 9.62819L8.21377 9.56021L8.22958 9.49006L8.24251 9.41919L8.25185 9.34976L8.2576 9.28178L8.25976 9.21525L8.2576 9.15016L8.25185 9.08652L8.24251 9.0236L8.22886 8.96285L8.21377 8.90933L8.19366 8.85726L8.16995 8.80808L8.14193 8.7618L8.1096 8.71913L8.07368 8.67863L8.03344 8.64175L7.98962 8.60776L7.9422 8.57666L7.90197 8.55569L7.8603 8.53761L7.81647 8.52314L7.77049 8.5123L7.72307 8.50434L7.67278 8.5H7.59519L7.53412 8.50362L7.47018 8.51085L7.40336 8.52242L7.33655 8.53761L7.32721 8.5405L7.26398 8.56437L7.20076 8.59402L7.13825 8.62801L7.07719 8.66634L7.01755 8.71045L6.96008 8.75818L6.8947 8.81821L6.83004 8.88185L6.76682 8.94911L6.70503 9.01998L6.64396 9.09447L6.54913 9.22176L6.45573 9.35265L6.36376 9.48572L6.27396 9.62241L6.18487 9.76343L6.09794 9.90735L6.01244 10.0549L5.89533 10.2646L5.78254 10.4751L5.67333 10.687L5.56916 10.8989L5.46858 11.1122L5.37158 11.3255L5.2789 11.5382L5.19125 11.7501L5.10863 11.9605L5.0296 12.1688L4.97572 12.3163L4.92471 12.461L4.87585 12.602L4.82844 12.7409L4.78461 12.8761L4.74294 13.0084L4.7142 13.101L4.66176 13.1169L4.56979 13.1473L4.47783 13.182L4.38587 13.2196L4.29319 13.2608L4.20123 13.3057L4.1107 13.3549L4.02233 13.4076L3.93612 13.4633L3.85206 13.5226L3.78381 13.5754L3.71915 13.6297L3.65664 13.6861L3.59701 13.7454L3.54097 13.8069L3.48853 13.8705L3.45045 13.9204L3.41596 13.9732L3.38507 14.0267L3.3592 14.0809L3.3355 14.1366L3.3161 14.1938L3.30101 14.2523L3.28951 14.3088L3.27299 14.3782L3.26006 14.4519L3.25287 14.5272L3.25 14.6024L3.25216 14.6631L3.25862 14.7224L3.27012 14.7788L3.2852 14.8331L3.30532 14.8859L3.324 14.9228L3.34627 14.9575L3.37142 14.9886L3.40016 15.0168L3.43177 15.0428L3.46625 15.0652L3.50289 15.0833L3.5381 15.0963L3.57258 15.1057L3.58121 15.1079L3.61785 15.113L3.65952 15.1144L3.70334 15.113L3.7486 15.1072L3.79602 15.0985L3.84272 15.0869L3.85422 15.0833H3.85494L3.96989 15.0312L4.08771 14.9806L4.20841 14.93L4.33342 14.8794L4.46274 14.8295L4.59494 14.7803L4.73144 14.7311L4.87082 14.6819L5.01523 14.6335L5.16252 14.585L5.34859 14.5272L5.53611 14.4729L5.72506 14.423L5.91473 14.376L6.10584 14.3333L6.29767 14.295L6.49093 14.2603L6.68635 14.2292L6.83363 14.209L6.9802 14.1923L7.12748 14.1793L7.27404 14.1692L7.42061 14.1619L7.56573 14.159H7.72954L7.89191 14.1634L8.05428 14.1728L8.21593 14.1865L8.33016 14.2003L8.44224 14.2169L8.55217 14.2372L8.66065 14.261L8.76626 14.2885L8.87044 14.3196L8.97246 14.3536L9.07304 14.3919L9.17147 14.4331L9.26846 14.4787L9.3633 14.5279L9.45669 14.5792L9.50411 14.6082L9.50052 14.6219L9.484 14.6906L9.46675 14.7636L9.44879 14.8403L9.43011 14.9206L9.41071 15.0045L9.3906 15.0913L9.36976 15.1831L9.34749 15.2786L9.32522 15.3776L9.30223 15.4803L9.26056 15.6749L9.22104 15.873L9.1844 16.0741L9.15063 16.2788L9.11974 16.487L9.09172 16.6989L9.07089 16.8819L9.05364 17.0634L9.04071 17.2435L9.03209 17.4221L9.02778 17.5986V17.7736L9.03065 17.9479L9.03496 18.0571L9.04287 18.1634L9.05364 18.2661L9.06729 18.3666L9.08382 18.4643L9.10393 18.5583L9.12693 18.6501L9.15351 18.7384L9.18296 18.823L9.2153 18.9054L9.25122 18.985L9.28498 19.0501L9.32234 19.1115L9.36258 19.1694L9.40497 19.2236L9.45166 19.275L9.50124 19.3227L9.55369 19.3668L9.60901 19.4073L9.6672 19.4442L9.72827 19.4775L9.79221 19.5071L9.85975 19.5332L9.92944 19.5556L9.98978 19.5708L10.053 19.5816L10.1177 19.5888L10.1859 19.5917H10.2549L10.2621 19.5881ZM30.5389 21.9928L30.6589 21.9776L30.7753 21.9588L30.8917 21.9364L31.0052 21.9096L31.1173 21.8792L31.2286 21.8445L31.3378 21.8062L31.4463 21.7635L31.5526 21.7172L31.6583 21.6666L31.7624 21.6124L31.8652 21.5545L31.9658 21.4923L32.0656 21.4258L32.164 21.3556L32.261 21.2811L32.3566 21.203L32.45 21.1213L32.552 21.0273L32.6512 20.9318L32.746 20.8349L32.8372 20.7366L32.9249 20.6368L33.0089 20.5348L33.088 20.4321L33.1641 20.328L33.236 20.2224L33.3042 20.1153L33.3682 20.0069L33.4285 19.8969L33.4853 19.7863L33.5377 19.6742L33.5808 19.5737L33.6879 19.6214L33.8474 19.6901L34.0069 19.7545L34.1656 19.8145L34.3237 19.8709L34.481 19.923L34.6154 19.9642L34.749 20.0018L34.8819 20.0351L35.0134 20.0647L35.1442 20.0907L35.2749 20.1124L35.4035 20.1312L35.5221 20.1435L35.6399 20.1529L35.757 20.158H35.9294L36.0422 20.1529L36.1536 20.1435L36.2635 20.1312L36.3648 20.1146L36.464 20.0944L36.561 20.0705L36.6551 20.043L36.7463 20.0119L36.8347 19.9772L36.9223 19.9382L37.0071 19.8948L37.0682 19.8579L37.1278 19.8167L37.1875 19.7725L37.2464 19.7241L37.3038 19.672L37.3613 19.6163L37.4166 19.5585L37.4684 19.4984L37.5165 19.4377L37.5618 19.3755L37.602 19.3119L37.6386 19.2468L37.6659 19.1904L37.6896 19.1332L37.7105 19.0754L37.7263 19.0168L37.7378 18.9582L37.7457 18.8996L37.75 18.8396V18.7861L37.7443 18.7333L37.7342 18.6812L37.7205 18.6306L37.7011 18.5807L37.6774 18.533L37.6501 18.486L37.62 18.4426L37.6121 18.4339L37.6027 18.4259L37.5927 18.4194L37.5819 18.4151L37.5704 18.4122H37.5589L37.5474 18.4129L37.5359 18.4158L37.5251 18.4216L37.5151 18.4281L37.5072 18.4368L37.5 18.4462L37.4949 18.457L37.4914 18.4686V18.4751L37.482 18.5438L37.4705 18.6067L37.4554 18.6668L37.4382 18.7246L37.4174 18.7789L37.3936 18.8309L37.3678 18.8794L37.3383 18.9249L37.3053 18.9691L37.2701 19.0096L37.2262 19.0537L37.1788 19.0956L37.1285 19.1354L37.0739 19.173L37.015 19.2084L36.9518 19.2424L36.8857 19.2743L36.8153 19.3039L36.7427 19.3307L36.6766 19.3473L36.6055 19.3618L36.5315 19.3733L36.4553 19.3827L36.3763 19.3885L36.2944 19.3921H36.2104L36.1227 19.39L36.0329 19.3849L35.9402 19.3777L35.8454 19.3661L35.747 19.3524L35.6464 19.3357L35.5436 19.3169L35.4459 19.2959L35.3453 19.2714L35.2448 19.2439L35.1427 19.2121L35.0386 19.1766L34.9337 19.1368L34.8259 19.0942L34.7174 19.0486L34.6075 18.9987L34.4961 18.9445L34.3826 18.8873L34.2677 18.8266L34.1513 18.7615L34.0327 18.6928L33.9623 18.6509L33.9803 18.5966L34.0169 18.4845L34.0543 18.3674L34.0924 18.2473L34.1312 18.1229L34.1714 17.9949L34.2116 17.864L34.2533 17.7288L34.295 17.5906L34.3582 17.378L34.4214 17.1611L34.4825 16.9405L34.5436 16.7148L34.6046 16.4856L34.665 16.252L34.7224 16.0148L34.7785 15.7754L34.8324 15.5331L34.8834 15.2887L34.9322 15.0428L34.9789 14.7933L35.022 14.5431L35.0608 14.2943L35.096 14.0462L35.1262 13.7989L35.1528 13.553L35.1751 13.3086V13.297V13.2934L35.1679 13.2355L35.1578 13.1777L35.1427 13.1227L35.1241 13.0699L35.1018 13.0193L35.0759 12.9716L35.0457 12.9267L35.012 12.8855L34.9739 12.8464L34.9322 12.8117L34.8848 12.7785L34.8352 12.7495L34.7835 12.7257L34.7296 12.7054L34.6736 12.6902L34.6161 12.6787L34.5558 12.6721L34.4961 12.67H34.4523L34.4092 12.6736L34.3589 12.6779L34.3065 12.6873L34.2547 12.7011L34.2044 12.7199L34.1549 12.7423L34.106 12.7691L34.0586 12.8002L34.0119 12.8349L33.9659 12.8739L33.9221 12.9159L33.9156 12.9224L33.8617 12.9889L33.8093 13.0591L33.7597 13.1336L33.713 13.2095L33.6692 13.289L33.6282 13.3722L33.5902 13.4583L33.5557 13.5465L33.5234 13.6376L33.4838 13.7569L33.4443 13.8792L33.4041 14.005L33.3639 14.1337L33.3229 14.2668L33.2812 14.4035L33.2396 14.5438L33.2209 14.6125L33.1986 14.679L33.172 14.7448L33.1397 14.8114L33.1038 14.8786L33.0635 14.9444L32.9701 15.0725L32.8724 15.199L32.7726 15.3241L32.6684 15.4463L32.5613 15.5664L32.4521 15.6836L32.3552 15.7812L32.2546 15.8788L32.1504 15.9743L32.0441 16.0676L31.9341 16.1594L31.8213 16.2491L31.7057 16.3366L31.5907 16.4154L31.5397 16.4487L31.4887 16.4776L31.4363 16.5022L31.4075 16.5131L31.3809 16.521L31.3558 16.5254L31.3321 16.5275H31.312L31.3055 16.5261H31.3041L31.3026 16.5246L31.3005 16.5217L31.2969 16.5145L31.2926 16.5022L31.289 16.482L31.2796 16.427L31.2746 16.3728V16.3171L31.2775 16.2592L31.2839 16.1999L31.2954 16.1377L31.3163 16.0423L31.3385 15.949L31.3615 15.8593L31.3852 15.7725L31.4463 15.5664L31.511 15.3603L31.5807 15.1556L31.6547 14.9502L31.7337 14.7448L31.7775 14.6291L31.8178 14.5113L31.8551 14.3919L31.8882 14.2711L31.9176 14.1489L31.9442 14.0253L31.9672 13.8994L31.9866 13.7736L32.0017 13.6485L32.0096 13.6L32.0153 13.5479L32.0168 13.498L32.0153 13.4489L32.0089 13.4004L31.9988 13.3549L31.9851 13.31L31.9665 13.2681L31.9442 13.2276L31.9176 13.1892L31.8874 13.1538L31.8544 13.1205L31.817 13.0894L31.7768 13.0612L31.733 13.0352L31.6856 13.0113L31.6345 12.9896L31.5749 12.9708L31.5167 12.9571L31.4592 12.947L31.4018 12.9426H31.3464L31.2918 12.947L31.238 12.9556L31.1848 12.9687L31.1316 12.986L31.0799 13.0077L31.0296 13.033L30.9793 13.0627L30.9305 13.0974L30.883 13.1357L30.8378 13.1762L30.8299 13.1849L30.8263 13.1892L30.7487 13.3013L30.6725 13.417L30.5985 13.5357L30.5253 13.6579L30.4541 13.7837L30.3837 13.9124L30.3162 14.0448L30.2508 14.1793L30.189 14.3145L30.1315 14.4505L30.0769 14.5879L30.0267 14.7253L29.98 14.8634L29.9368 15.003L29.9031 15.1252L29.8729 15.2475L29.8463 15.369L29.8241 15.4912L29.8054 15.612L29.7917 15.7327L29.7802 15.8535L29.7738 15.9736L29.7716 16.0495V16.124L29.7738 16.1717L29.6588 16.3352L29.528 16.516L29.3944 16.696L29.2586 16.8747L29.1192 17.0526L29.0144 17.182L28.9087 17.3079L28.8031 17.4301L28.6968 17.5487L28.5905 17.6637L28.4834 17.7743L28.3792 17.8785L28.311 17.9291L28.2406 17.9768L28.1702 18.0188L28.1292 18.0397L28.0861 18.0578L28.0409 18.0745L27.9949 18.0875L27.9453 18.0983L27.9144 18.1041L27.89 18.107H27.8699L27.8533 18.1041L27.839 18.0998L27.8275 18.0947L27.8181 18.0875L27.8095 18.0788L27.8009 18.0651L27.7872 18.039L27.775 18.0108L27.7643 17.9783L27.7542 17.9421L27.7463 17.9045L27.7405 17.8626L27.7362 17.8156L27.729 17.7288L27.7233 17.6405L27.7211 17.548V17.4525L27.724 17.3534L27.7298 17.2507L27.7377 17.1444L27.7484 17.0345L27.7671 16.8841L27.788 16.7315L27.8131 16.5767L27.8418 16.4183L27.8727 16.2585L27.9079 16.0965L27.9532 15.8991L28.0028 15.6995L28.0552 15.497L28.1113 15.293L28.1709 15.0869L28.2327 14.8815L28.2945 14.6805L28.3584 14.483L28.4231 14.29L28.4892 14.1005L28.5438 13.9464L28.5991 13.7967L28.6544 13.6506L28.709 13.5089L28.7643 13.3708L28.8189 13.2377L28.8592 13.1415L28.8994 13.0489L28.9396 12.9607L28.9784 12.8761L29.0172 12.7958L29.0553 12.7192L29.0927 12.6468L29.1135 12.6071H29.1286H29.1631H29.181L29.2033 12.6092L29.4562 12.6222L29.7199 12.6345L29.9009 12.6411L29.9649 12.6396L30.0259 12.6353L30.0848 12.628L30.1409 12.6179L30.1948 12.6042L30.2458 12.5875L30.3054 12.5637L30.3636 12.5362L30.4182 12.5044L30.4692 12.4689L30.5174 12.4284L30.5626 12.3843L30.5978 12.3424L30.6287 12.299L30.656 12.2534L30.6783 12.2042L30.697 12.1536L30.7113 12.1008L30.7214 12.048L30.7279 12.0039L30.7293 11.9612L30.7279 11.9244V11.9142L30.7214 11.8824L30.7185 11.8737L30.7092 11.8441L30.7063 11.8347L30.6934 11.8072L30.6883 11.7985L30.6718 11.7732L30.6654 11.7645L30.6452 11.7421L30.6388 11.7356L30.6151 11.7146L30.6072 11.7088L30.5763 11.6886L30.5274 11.6626L30.4764 11.6401L30.4225 11.6213L30.3665 11.6047L30.3083 11.591L30.2465 11.5808L30.1833 11.5743L30.0848 11.5671L29.9864 11.5628H29.8894L29.8154 11.5635L29.7436 11.5671L29.684 11.57L29.6293 11.5729L29.5791 11.5751L29.5388 11.5765L29.5553 11.544L29.6265 11.4087L29.7005 11.2756L29.7781 11.1447L29.8578 11.0131L29.9361 10.8779L30.013 10.7383L30.0877 10.5973L30.0913 10.5886L30.1351 10.4707L30.1538 10.4143L30.1775 10.3543L30.1969 10.3015L30.2156 10.2436L30.2307 10.1836L30.2443 10.1214L30.2566 10.0542L30.2602 10.0035V9.9558L30.2551 9.9088L30.2458 9.86323L30.2321 9.81912L30.2142 9.77717L30.1926 9.73812L30.1667 9.69979L30.1373 9.66508L30.1028 9.63181L30.0647 9.60144L30.0245 9.57468L29.9828 9.55298L29.9383 9.53418L29.8909 9.52044L29.842 9.51248L29.7932 9.50814H29.7227L29.684 9.51104L29.6459 9.5161L29.5783 9.52839L29.5122 9.54575L29.449 9.56672L29.3872 9.59276L29.3269 9.62241L29.2565 9.66435L29.1875 9.70992L29.1207 9.76126L29.0575 9.8155L29.0496 9.82274L28.9317 9.95653L28.8168 10.0925L28.7054 10.2313L28.5977 10.3716L28.4935 10.5134L28.3922 10.658L28.3175 10.7701L28.2435 10.8858L28.1695 11.0059L28.0955 11.1303L28.0215 11.2583L27.9475 11.3914L27.8735 11.528L27.8138 11.6401L27.5444 11.7125L27.4596 11.7349L27.3727 11.7587L27.2829 11.7841L27.1909 11.8115L27.0674 11.8506L26.9474 11.8933L26.8295 11.9381L26.7591 11.9678L26.6909 11.9996L26.6262 12.035L26.5644 12.0726L26.5106 12.1095L26.484 12.1232L26.456 12.142L26.4488 12.1471L26.4265 12.1659L26.42 12.1724L26.3999 12.1948L26.3942 12.2013L26.374 12.2288L26.3561 12.2592L26.3525 12.2672L26.3396 12.2968L26.3295 12.3243L26.3266 12.3337L26.3223 12.3561L26.3209 12.3655L26.3195 12.3843V12.3959L26.3202 12.4002L26.323 12.4169L26.3259 12.4284L26.3288 12.4349L26.3353 12.4487L26.341 12.4595L26.3467 12.4668L26.3618 12.4848L26.3697 12.4928L26.3863 12.5065L26.3963 12.513H26.3978L26.415 12.5239L26.4258 12.529H26.4287L26.4466 12.5355L26.4581 12.5384H26.461L26.4804 12.5405H26.4926L26.5415 12.5376H26.5501L26.5953 12.5275L26.6866 12.5203L26.7793 12.5138L26.8669 12.5087L26.951 12.5051L27.0307 12.5029H27.1083L27.2204 12.5022L27.3296 12.5L27.4201 12.4964L27.3684 12.6186L27.275 12.8501L27.1852 13.0836L27.0982 13.3201L27.0149 13.5588L26.9352 13.8003L26.9079 13.8857L26.8892 13.9472L26.8159 13.9963L26.7211 14.0643L26.6269 14.1366L26.535 14.2111L26.3999 14.3203L26.2641 14.4245L26.1865 14.4809V14.4729L26.1837 14.4375L26.1851 14.4006L26.1894 14.3601L26.1959 14.3182L26.2146 14.2285L26.2383 14.1374L26.2469 14.1026L26.2548 14.0701L26.2605 14.0412L26.2641 14.0144L26.2656 13.9956L26.2893 13.7671L26.2965 13.6861L26.3 13.6029L26.3015 13.5183L26.2993 13.4351L26.2921 13.3527L26.2807 13.271L26.2641 13.19L26.2498 13.1451L26.2332 13.1032L26.2138 13.0648L26.1916 13.0301L26.1679 13.0027L26.1614 12.9954L26.1384 12.9744L26.1319 12.9687L26.1075 12.9513L26.0982 12.9455L26.0709 12.9318L26.0622 12.9282L26.0328 12.918L26.0249 12.9151L25.9846 12.9065L25.9408 12.9L25.897 12.8985H25.8467L25.7943 12.905L25.7411 12.9151L25.6879 12.9296L25.6175 12.9528L25.5471 12.9795L25.476 13.0106L25.4056 13.046L25.3344 13.0844L25.2662 13.1249L25.2023 13.1661L25.1441 13.2073L25.0902 13.2493L25.0399 13.2919L24.9249 13.4055L24.8129 13.5219L24.7029 13.6427L24.5937 13.7671L24.486 13.8951L24.3796 14.0267L24.2747 14.1619L24.1533 14.3182L24.0312 14.4693L23.9076 14.6154L23.7819 14.7579L23.7546 14.7875L23.761 14.7709L23.784 14.708L23.8085 14.6407L23.8343 14.572L23.8616 14.4997L23.8904 14.4237L23.9198 14.3456L23.9514 14.2639L23.9852 14.1793L24.0218 14.0911L24.0606 13.9992L24.1023 13.9038L24.1461 13.8047L24.1806 13.7287L24.2173 13.6492L24.2568 13.5667L24.2977 13.4814L24.3416 13.3932L24.3875 13.3013L24.4364 13.2073L24.4874 13.1097L24.4917 13.0981V13.0952L24.5097 13.0359L24.5262 12.973L24.5427 12.9079L24.5449 12.8963V12.8934L24.5478 12.8443V12.7944L24.5427 12.7459L24.5334 12.7004L24.5219 12.6606L24.519 12.6519L24.5025 12.615L24.4809 12.576L24.4572 12.5441L24.4515 12.5369L24.4235 12.5073L24.3897 12.4776L24.3516 12.4516L24.3099 12.4292L24.2661 12.4103L24.2187 12.3952L24.1684 12.3814L24.1188 12.3727L24.0843 12.3641L24.0427 12.3583L24.001 12.3568L23.9557 12.3583L23.9098 12.3641L23.8623 12.3735L23.8142 12.3865L23.7654 12.4031L23.7158 12.4234L23.6662 12.4465L23.5893 12.4856L23.5161 12.5239L23.4464 12.5608L23.3795 12.5969L23.3163 12.6316L23.2531 12.6678L23.1813 12.7213L23.1144 12.7741L23.0512 12.8284L22.9901 12.8848L22.9327 12.9426L22.8788 13.0019L22.8156 13.0742L22.7545 13.1502L22.6949 13.229L22.6374 13.3107L22.5792 13.3975L22.5354 13.4829L22.4937 13.5696L22.452 13.6593L22.4111 13.7526L22.3701 13.8495L22.3299 13.9508L22.2897 14.0549L22.2494 14.1627L22.2113 14.2748L22.1726 14.3905L22.1108 14.5872L22.0526 14.7846L21.9987 14.9857L21.9477 15.1889L21.9003 15.3936L21.8572 15.6004L21.8306 15.7356L21.8097 15.8542L21.6955 16.0061L21.5705 16.1696L21.513 16.2426L21.457 16.3127L21.4031 16.3786L21.3499 16.4415L21.2989 16.5008L21.2501 16.5557L21.2019 16.6078L21.1552 16.6555L21.11 16.6997L21.0719 16.7358L21.0352 16.7669L21.0008 16.7944L20.9691 16.8175L20.9397 16.8356L20.9124 16.8508L20.888 16.8609L20.8664 16.8674L20.8477 16.8703H20.8326H20.8283H20.8262L20.8233 16.8674L20.819 16.8631L20.8147 16.8551L20.8082 16.8414L20.8025 16.8226L20.7974 16.798L20.7931 16.7691L20.791 16.7358V16.6975V16.6541L20.7938 16.6064L20.8427 15.9699L20.8916 15.3357L20.898 15.2844L20.9016 15.2301V15.1795L20.8973 15.1303L20.8894 15.0833L20.8772 15.0377L20.8614 14.9958L20.8405 14.956L20.8168 14.9199L20.7831 14.8786L20.7464 14.8418L20.7069 14.8092L20.6652 14.7817L20.62 14.7579L20.5726 14.7391L20.5237 14.7253L20.4763 14.7152L20.4274 14.7094H20.3771L20.3218 14.7137L20.2658 14.7239L20.2097 14.7391L20.1537 14.7593L20.1063 14.7796L20.0603 14.8034L20.0165 14.8316L19.9748 14.8627L19.9346 14.8974L19.8965 14.9358L19.8606 14.9777L19.8268 15.0218L19.7823 15.0819L19.742 15.1448L19.7061 15.2084L19.6752 15.2728L19.6479 15.3379L19.6264 15.4015L19.6027 15.4731L19.5754 15.5418L19.5445 15.6105L19.5085 15.6778L19.4741 15.7364L19.3275 15.8622L19.1723 15.9909L19.0171 16.1153L18.8612 16.2346L18.7046 16.3496L18.548 16.461L18.4539 16.5239L18.3561 16.5847L18.2563 16.6432L18.1528 16.6997L18.0458 16.7532L17.9366 16.8052L17.8231 16.8544L17.7074 16.9022L17.5881 16.9463L17.471 16.9875L17.4588 16.9889L17.4466 16.9904H17.4236L17.4121 16.9882L17.4035 16.9846L17.3977 16.9803L17.3927 16.9752L17.3862 16.9658L17.3769 16.9455L17.369 16.9231L17.3632 16.8985L17.3589 16.8711L17.3575 16.8407V16.8074L17.3618 16.7532L17.369 16.6968L17.379 16.6404L17.3927 16.5818L17.4028 16.5442L17.4128 16.5109L17.4229 16.4812L17.4329 16.4552L17.443 16.4335L17.4538 16.4133L17.4581 16.4046L17.4875 16.3272L17.5199 16.2498L17.5565 16.171L17.5967 16.0914L17.6406 16.0097L17.688 15.9266L17.7397 15.8427L17.7958 15.7573L17.8633 15.6582L17.9337 15.5592L18.0077 15.4615L18.086 15.3639L18.1672 15.2663L18.2512 15.1701L18.3403 15.0739L18.4316 14.9799L18.5271 14.8873L18.6248 14.7969L18.7269 14.7087L18.8325 14.6233L18.9417 14.5395L19.0538 14.4585L19.1543 14.3905L19.2556 14.3254L19.3598 14.2646L19.464 14.2068L19.5703 14.1525L19.6781 14.1012L19.7873 14.0535L19.8972 14.0093L19.9231 14.0007L19.9468 13.9949L19.9683 13.992H19.9885L20.0035 13.9927L20.0165 13.9963L20.0273 14.0007L20.0366 14.0072L20.0452 14.0159L20.0546 14.0289L20.0632 14.0462L20.0711 14.0672L20.0775 14.0932L20.0826 14.1193V14.1395L20.0819 14.1699L20.0797 14.2046L20.0768 14.2473V14.2856L20.0804 14.3109L20.0833 14.3225V14.3254L20.0919 14.3478L20.0962 14.3594L20.107 14.3796L20.1142 14.3898L20.1156 14.3919L20.1307 14.4086L20.1393 14.4165L20.1415 14.4187L20.1602 14.4324L20.1702 14.4389L20.1803 14.4433L20.2011 14.4505L20.2126 14.4534H20.2133L20.2335 14.4563H20.2449L20.2457 14.457H20.2643L20.2758 14.4548H20.2787L20.296 14.4505L20.3075 14.4469L20.3118 14.4447L20.3283 14.4368L20.3383 14.4303L20.3412 14.4281L20.3563 14.4165L20.3649 14.4086L20.3786 14.3926L20.385 14.384L20.3987 14.363L20.4188 14.3283L20.4368 14.2986L20.4526 14.2726L20.4677 14.2502L20.482 14.2306L20.4885 14.2205L20.5158 14.1627L20.541 14.1034L20.5611 14.0441L20.5776 13.9848L20.5905 13.9247L20.5984 13.8662L20.6027 13.8069V13.7483L20.5984 13.6897L20.5905 13.6311L20.5776 13.5733L20.5611 13.5161L20.5388 13.4561L20.5144 13.3997L20.4871 13.3454L20.4562 13.2941L20.4231 13.2464L20.3865 13.2008L20.3477 13.1589L20.306 13.1205L20.2608 13.0844L20.2133 13.0518L20.1623 13.0222L20.0847 12.9875L20.0071 12.9571L19.9281 12.9311L19.8484 12.9101L19.7672 12.8934L19.6846 12.8812L19.6012 12.8732L19.5172 12.8703H19.4309L19.3447 12.8761L19.2571 12.8855L19.1687 12.8992L19.0631 12.9202L18.9575 12.9448L18.8526 12.9744L18.747 13.007L18.6414 13.0432L18.5358 13.0836L18.4301 13.1285L18.3252 13.1769L18.2196 13.2283L18.1126 13.2854L17.9876 13.3671L17.8669 13.4503L17.7483 13.5364L17.6319 13.6253L17.5177 13.7172L17.4056 13.8126L17.2964 13.911L17.1901 14.013L17.0859 14.1178L16.9861 14.2241L16.8898 14.3326L16.7971 14.4425L16.7087 14.5546L16.6247 14.6682L16.5435 14.7853L16.4666 14.9039L16.3962 15.0197L16.3294 15.1368L16.2662 15.2547L16.2065 15.3733L16.1512 15.4919L16.1002 15.6127L16.06 15.7161L16.0097 15.7602L15.9472 15.8152L15.8128 15.9287L15.6763 16.0394L15.5362 16.1479L15.394 16.2527L15.2488 16.3547L15.1001 16.4538L14.9492 16.55L14.7955 16.6425L14.6382 16.7336L14.4794 16.8204L14.4111 16.8537L14.3429 16.8833L14.2761 16.9087L14.2092 16.9304L14.1439 16.947L14.0792 16.96L14.0153 16.9694L13.952 16.9745L13.8895 16.9759L13.8263 16.973L13.7652 16.9665L13.7042 16.9564L13.6582 16.9448L13.6144 16.9304L13.5713 16.9123L13.5303 16.892L13.4922 16.8682L13.4556 16.8407L13.4204 16.8103L13.3866 16.777L13.3536 16.7394L13.3227 16.6989L13.2932 16.6548L13.2652 16.6064L13.2393 16.555L13.2149 16.4986L13.1934 16.4429L13.1754 16.3612L13.1603 16.2759L13.1495 16.1891L13.1431 16.1008L13.1402 16.0126L13.1416 15.9222L13.1474 15.8318L13.1574 15.74L13.1711 15.6474L13.1912 15.5425L13.2142 15.4377L13.2415 15.3343L13.2717 15.2323L13.3062 15.131L13.3442 15.0305L13.3852 14.9307L13.4304 14.8324L13.4786 14.7347L13.5296 14.64L13.5856 14.5467L13.6445 14.4548L13.707 14.3652L13.7739 14.2777L13.8436 14.1916L13.9176 14.1077L13.9851 14.0354L14.0548 13.966L14.1266 13.8994L14.1999 13.8351L14.2753 13.775L14.3537 13.7172L14.4334 13.6608L14.516 13.608L14.5828 13.5682H14.5943L14.6209 13.5718L14.6446 13.5769L14.6647 13.5834L14.6813 13.5906L14.6949 13.5986L14.7064 13.6087L14.7165 13.6195L14.7244 13.6318L14.7316 13.6463L14.7395 13.6702L14.7445 13.6969L14.7474 13.7244V13.7562L14.7431 13.7902L14.7366 13.8278L14.7265 13.8683L14.7122 13.911L14.692 13.9638L14.6691 14.0188L14.6425 14.0752L14.613 14.1337L14.58 14.1952L14.544 14.2581L14.5045 14.3218L14.4449 14.4136L14.3824 14.5026L14.3163 14.5894L14.2473 14.6747L14.1748 14.7579L14.0993 14.8374L14.0224 14.9141L13.9449 14.9864L13.8658 15.0551L13.7854 15.1195L13.7351 15.1563L13.6862 15.1903L13.6381 15.22L13.5907 15.246L13.5432 15.2684L13.4965 15.288L13.4513 15.3046L13.4039 15.3183L13.3924 15.3227L13.3823 15.3292L13.373 15.3371L13.3651 15.3458L13.3586 15.3559L13.3543 15.3675L13.3335 15.4413L13.3155 15.5136L13.3011 15.5852L13.2903 15.6561L13.2832 15.7255L13.2796 15.7942V15.8615L13.2824 15.9273L13.2889 15.9895L13.2911 16.001L13.2954 16.0126L13.3011 16.0227L13.309 16.0321L13.3176 16.0401L13.3277 16.0466L13.3392 16.0509L13.3507 16.0538H13.3629H13.3744L13.3823 16.0517L13.503 16.0141L13.6259 15.9728L13.7494 15.928L13.8737 15.8803L13.9987 15.8282L14.1252 15.7732L14.2524 15.7139L14.3795 15.6517L14.5031 15.5867L14.6245 15.5179L14.7431 15.4456L14.8587 15.3704L14.9715 15.2923L15.0822 15.212L15.1756 15.1383L15.2654 15.0623L15.3501 14.9849L15.432 14.9047L15.5096 14.8229L15.5836 14.7391L15.6526 14.6537L15.7187 14.5655L15.764 14.499L15.8042 14.431L15.8416 14.3623L15.8753 14.2921L15.9048 14.2212L15.9307 14.1489L15.9529 14.0752L15.9716 14.0007L15.9853 13.9255L15.996 13.8488L16.0025 13.7707L16.0047 13.7027V13.6362L15.9982 13.5718L15.9896 13.5103L15.9766 13.4503L15.9601 13.3925L15.9393 13.3375L15.9148 13.2847L15.8875 13.2348L15.8545 13.1871L15.8179 13.1422L15.7776 13.101L15.7273 13.0554L15.6734 13.0135L15.6174 12.9759L15.5578 12.9412L15.4967 12.9101L15.4328 12.8826L15.366 12.858L15.297 12.8363L15.2251 12.8182L15.1511 12.8038L15.0656 12.7908L14.978 12.7814L14.8882 12.777H14.7538L14.6691 12.7806L14.5836 12.7879L14.4973 12.798L14.4097 12.8117L14.3199 12.8284L14.2071 12.8522L14.0957 12.8804L13.9858 12.9123L13.8766 12.9484L13.7681 12.9882L13.6611 13.0323L13.5562 13.08L13.452 13.1314L13.3385 13.1929L13.2271 13.2572L13.1194 13.3259L13.013 13.3968L12.9088 13.4713L12.8075 13.5494L12.7077 13.6311L12.6107 13.7157L12.5159 13.804L12.4232 13.8958L12.3334 13.9913L12.2457 14.0896L12.1595 14.1909L12.0762 14.2965L12.0022 14.3977L11.931 14.5004L11.8635 14.6053L11.8003 14.7116L11.7406 14.8193L11.6853 14.9293L11.6336 15.0414L11.5862 15.1542L11.5424 15.2699L11.5028 15.3863L11.4669 15.5049L11.4339 15.625L11.4059 15.7465L11.3821 15.8701L11.362 15.9967L11.3541 16.09L11.3498 16.1797V16.2665L11.3505 16.3511L11.3563 16.4342L11.3649 16.516L11.3764 16.5948L11.3915 16.6722L11.4102 16.7467L11.4324 16.819L11.4583 16.8899L11.4878 16.9586L11.5194 17.0244L11.5553 17.088L11.5991 17.1589L11.6458 17.2261L11.6947 17.2905L11.7464 17.352L11.801 17.4098L11.857 17.4648L11.9167 17.5169L11.9785 17.5653L12.0431 17.6109L12.1099 17.6528L12.1789 17.6919L12.2507 17.7288L12.3276 17.7628L12.4067 17.7939L12.4878 17.8213L12.5705 17.8452L12.6545 17.8655L12.7407 17.8821L12.8291 17.8958L12.9189 17.906L13.0109 17.9132L13.1043 17.9168H13.2415L13.3529 17.9103L13.4642 17.9002L13.5756 17.8864L13.6869 17.8676L13.7983 17.8452L13.9104 17.8184L14.0224 17.7874L14.1352 17.7526L14.2473 17.7136L14.3623 17.6695L14.5117 17.5971L14.6568 17.5227L14.7998 17.4446L14.9392 17.3628L15.0771 17.2797L15.2122 17.1914L15.3444 17.101L15.4752 17.007L15.6038 16.9094L15.7295 16.8096L15.8387 16.7177L15.8358 16.7597L15.8337 16.8718L15.8365 16.9542L15.843 17.0331L15.8509 17.1075L15.861 17.1799L15.8739 17.2493L15.889 17.3158L15.9062 17.3795L15.9263 17.4402L15.9486 17.4981L15.973 17.553L16.0011 17.6058L16.0312 17.6543L16.0686 17.7078L16.1088 17.7584L16.1519 17.804L16.1965 17.8467L16.2446 17.885L16.2935 17.9197L16.3452 17.9501L16.3991 17.9768L16.4551 17.9992L16.5133 18.0173L16.5794 18.0325L16.6462 18.0441L16.7159 18.0513L16.787 18.0542L16.8589 18.0528L16.9329 18.047L17.0083 18.0369L17.0859 18.0231L17.165 18.0058L17.254 17.9812L17.3431 17.9522L17.4308 17.9204L17.5199 17.8843L17.6082 17.8438L17.6966 17.7996L17.7843 17.7519L17.8683 17.7027L17.9423 17.6666L18.0213 17.6246L18.1032 17.5791L18.1866 17.5299L18.2728 17.4764L18.382 17.4055L18.4912 17.331L18.6019 17.2529L18.7132 17.1705L18.8598 17.0584L19.002 16.9463L19.14 16.8342L19.2197 16.7676L19.2959 16.7025L19.3699 16.6389L19.3929 16.6187L19.4087 16.9058L19.4166 16.9998L19.4266 17.0916L19.4403 17.182L19.4575 17.2717L19.4791 17.3599L19.4978 17.4229L19.52 17.4843L19.5466 17.5436L19.5768 17.6015L19.6113 17.6557L19.6486 17.7092L19.6903 17.7599L19.7269 17.7982L19.7672 17.8344L19.811 17.8676L19.8584 17.8987L19.908 17.9277L19.9612 17.9537L20.0172 17.9768L20.0761 17.9978L20.1365 18.0159L20.148 18.0188H20.1573H20.2385L20.3024 18.0123L20.3664 18.0014L20.4303 17.9862L20.4935 17.966L20.5575 17.9421L20.6214 17.9125L20.6854 17.8785L20.75 17.8409L20.8326 17.7852L20.9153 17.7252L20.9979 17.6615L21.0805 17.5928L21.1624 17.5198L21.245 17.4424L21.3277 17.3607L21.4282 17.2536L21.5281 17.1415L21.6272 17.0265L21.6797 16.9622L21.6775 17.002L21.6747 17.0996V17.1936L21.6761 17.2854L21.6797 17.373L21.6862 17.4583L21.6941 17.54L21.7056 17.6181L21.7178 17.6926L21.7329 17.7635L21.7365 17.7751L21.7379 17.7794L21.7566 17.8192L21.7781 17.8568L21.7824 17.864L21.8083 17.898L21.8399 17.9327L21.8758 17.9645L21.9153 17.992L21.957 18.0173L22.0023 18.0397L22.0511 18.0578L22.1029 18.0745L22.1575 18.0875L22.2149 18.0976L22.2746 18.1048L22.3191 18.1092H22.3665L22.4139 18.1056L22.4606 18.0976L22.5081 18.0839L22.5533 18.0665L22.5993 18.0463L22.6446 18.0202L22.6934 17.9891L22.7387 17.9551L22.7804 17.919L22.817 17.8806L22.8493 17.8401L22.8774 17.7975L22.8982 17.7555L22.9025 17.7447L22.9054 17.7331V17.7273L22.9068 17.7071L22.9097 17.6926L22.9133 17.6803L22.9197 17.6651L22.932 17.6376L22.9434 17.6037L22.9528 17.5733L22.9751 17.5154L22.9981 17.4482L23.0182 17.3773L23.0368 17.3028L23.0527 17.2233L23.0663 17.1415L23.0778 17.0743L23.0914 17.0128L23.1073 16.9549L23.1252 16.9007L23.1446 16.8501L23.1669 16.8031L23.192 16.7582L23.3113 16.5594L23.4327 16.3641L23.5563 16.1724L23.6813 15.9851L23.8085 15.8014L23.9378 15.6214L24.0269 15.502L24.1196 15.3813L24.2165 15.2605L24.3178 15.1383L24.4235 15.0146L24.5341 14.8902L24.6483 14.7644L24.7669 14.6371L24.8107 14.5915L24.8272 14.64L24.8495 14.7152L24.8682 14.7723L24.8897 14.8287L24.9149 14.883L24.9429 14.9358L24.9759 14.9857L25.0126 15.0334L25.0535 15.0782L25.0988 15.1209L25.1347 15.1484L25.175 15.173L25.2166 15.1954L25.2626 15.2156L25.3115 15.2323L25.3632 15.246L25.4243 15.2598L25.4875 15.2706L25.5507 15.2764L25.6132 15.2778L25.6764 15.275L25.7389 15.267L25.8007 15.2554L25.8625 15.2388L25.9415 15.2128L26.0199 15.1831L26.0982 15.1484L26.1758 15.1101L26.2533 15.0667L26.3302 15.0197L26.4057 14.969L26.4789 14.9148L26.5508 14.8584L26.6212 14.7984L26.6621 14.76L26.6356 14.8678L26.5917 15.0544L26.5522 15.241L26.512 15.4442L26.4746 15.6452L26.4416 15.8448L26.4114 16.0423L26.3848 16.2375L26.3626 16.4299L26.3432 16.6216L26.3302 16.7684L26.3202 16.913L26.3137 17.0555L26.3094 17.1943L26.308 17.331L26.3094 17.4648L26.3137 17.5964L26.3202 17.7259L26.3302 17.8517L26.3324 17.8633L26.3532 17.9479L26.3776 18.0318L26.4064 18.1135L26.4394 18.1916L26.4753 18.2683L26.5156 18.342L26.5594 18.4129L26.6075 18.4816L26.6586 18.5467L26.7139 18.6104L26.7728 18.6704L26.8367 18.7297L26.9 18.776L26.9632 18.8179L27.0293 18.857L27.0975 18.8924L27.1679 18.9242L27.2405 18.9517L27.3059 18.972L27.3734 18.9879L27.4424 18.9994L27.5135 19.0074L27.5868 19.0103H27.6615L27.7384 19.0038L27.816 18.9929L27.8914 18.9785L27.9647 18.9597L28.0365 18.9372L28.1062 18.9105L28.1745 18.8794L28.2528 18.8396L28.3311 18.7955L28.4087 18.7478L28.4856 18.6971L28.5632 18.6422L28.6724 18.5511L28.7794 18.457L28.885 18.358L28.9892 18.2553L29.0919 18.149L29.1933 18.0369L29.2938 17.9211L29.393 17.8018L29.5324 17.6225L29.6681 17.4409L29.8011 17.258L29.9297 17.0721L29.9914 16.9803L30.0015 16.9962L30.041 17.0497L30.0827 17.1003L30.128 17.1473L30.1754 17.1914L30.2264 17.2312L30.2788 17.2681L30.3356 17.3014L30.3945 17.331L30.4556 17.3563L30.5188 17.3787L30.5856 17.3968L30.6539 17.4113L30.7243 17.4221L30.7976 17.4301L30.873 17.4337H30.952L31.0354 17.4286L31.1173 17.42L31.1984 17.4069L31.2775 17.3889L31.3565 17.3679L31.4341 17.3419L31.5103 17.3122L31.585 17.2782L31.6805 17.2305L31.7746 17.1784L31.8666 17.1235L31.9564 17.0649L32.0462 17.0027L32.1331 16.9369L32.2337 16.8551L32.3343 16.7691L32.4327 16.6809L32.5297 16.5876L32.6246 16.4921L32.9292 16.1818L32.9256 16.2072L32.9084 16.3315L32.8897 16.4603L32.8681 16.5933L32.8459 16.73L32.8214 16.8703L32.7956 17.015L32.7683 17.1632L32.7295 17.357L32.6871 17.5501L32.6404 17.744L32.5901 17.9378L32.5362 18.1316L32.4773 18.3261L32.4148 18.52L32.3573 18.6892L32.2962 18.8562L32.2323 19.0204L32.1655 19.1831L32.0958 19.343L32.0225 19.4999L31.9456 19.6547L31.8666 19.8073L31.807 19.9157L31.7459 20.0199L31.6827 20.1197L31.618 20.2151L31.5519 20.307L31.4837 20.3959L31.4133 20.4806L31.3414 20.5623L31.2674 20.6389L31.192 20.7134L31.1137 20.7836L31.0555 20.8342L30.9973 20.8798L30.9362 20.9217L30.8737 20.96L30.8098 20.9947L30.7257 21.0345L30.6409 21.0692L30.5547 21.1003L30.4649 21.1264L30.4204 21.1394L30.378 21.1473L30.3377 21.1531L30.2997 21.1553L30.2637 21.1539L30.2293 21.1502L30.1969 21.143L30.166 21.1329L30.1366 21.1199L30.1086 21.1032L30.0813 21.0844L30.054 21.062L30.0281 21.036L29.995 20.9976L29.9649 20.9564L29.9376 20.913L29.9139 20.8675L29.8923 20.8197L29.8743 20.7706L29.8593 20.7185L29.847 20.6642L29.8377 20.6071L29.8312 20.5493V20.4748L29.8341 20.4003L29.8406 20.3287L29.8506 20.2585L29.8643 20.1913L29.8801 20.1262L29.8995 20.0625L29.9218 20.0025L29.9483 19.9439L29.9778 19.8875L30.0108 19.8333L30.0547 19.7675L30.1021 19.706L30.1524 19.646L30.2048 19.5903L30.2609 19.5375L30.3198 19.4876L30.3816 19.4413L30.4462 19.3972L30.5145 19.3567L30.5849 19.3184L30.6567 19.2829L30.73 19.2518L30.804 19.2236L30.8802 19.1983L30.9578 19.1766L31.0368 19.1578L31.1173 19.1426L31.1999 19.1311L31.2825 19.1209L31.3637 19.1159L31.4449 19.1144L31.5239 19.1159L31.6015 19.1202L31.6784 19.1296L31.7538 19.1419L31.8285 19.1578L31.9047 19.1781L31.9162 19.1795H31.9277L31.9392 19.1781L31.9507 19.1737L31.9614 19.1679L31.9708 19.1607L31.9787 19.152L31.983 19.1455L32.0089 19.105L32.0347 19.0595L32.0606 19.0103L32.0872 18.9568L32.113 18.8989L32.1389 18.8382L32.1648 18.7731L32.1913 18.7044L32.2201 18.6241L32.2459 18.5474L32.2689 18.4729L32.2876 18.4006L32.3027 18.3305L32.3149 18.2632L32.3243 18.2003V18.1887L32.3235 18.1772L32.3207 18.1656L32.3156 18.1547L32.3092 18.1446L32.3013 18.1359L32.2912 18.1287L32.2811 18.1236L32.2697 18.12H32.2689L32.1719 18.0991L32.0735 18.0831L31.9765 18.0716L31.8795 18.0636L31.784 18.06H31.6891L31.6037 18.0643L31.5189 18.0716L31.4348 18.0817L31.3515 18.0954L31.2689 18.1121L31.1632 18.1388L31.0583 18.1685L30.9563 18.2025L30.8557 18.2401L30.7573 18.282L30.6603 18.3276L30.5648 18.3768L30.4714 18.4303L30.3801 18.4874L30.2903 18.5482L30.2027 18.6125L30.1186 18.6798L30.0367 18.7507L29.9577 18.8251L29.8808 18.9025L29.8068 18.9828L29.735 19.0674L29.6667 19.1542L29.6013 19.2432L29.5395 19.3343L29.4813 19.4268L29.426 19.5216L29.3743 19.6178L29.3254 19.7161L29.2809 19.8152L29.2399 19.9172L29.2012 20.0213L29.1753 20.1088L29.153 20.1963L29.1358 20.2846L29.1236 20.3728L29.1149 20.4617L29.1121 20.5507V20.6404L29.1185 20.7308L29.1272 20.8103L29.1386 20.8884L29.1545 20.9644L29.1731 21.0381L29.1954 21.1105L29.2213 21.1813L29.25 21.25L29.2831 21.3173L29.319 21.3817L29.3585 21.4446L29.4016 21.5046L29.4483 21.5617L29.4986 21.616L29.5518 21.668L29.6092 21.7165L29.6696 21.7621L29.7342 21.8055L29.8011 21.846L29.865 21.8792L29.9318 21.9089L30.0001 21.9349L30.0719 21.9559L30.1445 21.9725L30.2199 21.9863L30.2968 21.9949L30.3765 22H30.4577L30.5418 21.9978L30.5389 21.9928ZM4.61434 19.3683H4.62583L4.65313 19.3625L4.66319 19.3603L4.70127 19.348L4.7415 19.3307L4.77886 19.3104L4.8155 19.2844L4.84855 19.2555L4.87945 19.2229L4.9089 19.186L4.94554 19.1325L4.97787 19.0754L5.00733 19.0153L5.03319 18.9517L5.05547 18.8844L5.07055 18.828L5.08205 18.7752L5.09067 18.7246L5.0957 18.6754V18.6284L5.09426 18.5894L5.0957 18.4787L5.09929 18.3623L5.10576 18.2437L5.11438 18.1207L5.12516 17.9956L5.13953 17.8669L5.15605 17.736L5.18191 17.548L5.21209 17.3585L5.24657 17.1661L5.28465 16.9723L5.32704 16.7763L5.3723 16.5789L5.42116 16.3793L5.47145 16.179L5.52605 15.9765L5.58281 15.7725L5.64316 15.5693L5.70638 15.369L5.77248 15.1708L5.84145 14.9748L5.91401 14.7817L5.91689 14.7702L5.91833 14.7586V14.747L5.91545 14.7354L5.91114 14.7246L5.90468 14.7145L5.89677 14.7051L5.88743 14.6971L5.87666 14.6913L5.86588 14.687L5.85438 14.6848H5.84433L5.75308 14.6863L5.6604 14.6942L5.56916 14.7058L5.4772 14.7224L5.38667 14.7427L5.27531 14.7716L5.16611 14.8027L5.05834 14.8367L4.95416 14.8736L4.85358 14.9119L4.75731 14.951L4.66607 14.9907L4.57913 15.0312L4.52525 15.0573L4.47496 15.0811L4.42754 15.1036L4.38372 15.1245L4.34276 15.1433L4.30469 15.1607L4.29391 15.1665L4.28457 15.1737L4.27667 15.1831L4.2702 15.1932L4.26589 15.2048L4.26445 15.2113L4.23715 15.3285L4.21129 15.45L4.18758 15.5758L4.16531 15.7053L4.14447 15.8383L4.12435 15.9765L4.10711 16.1189L4.09059 16.265L4.07191 16.4617L4.05682 16.6577L4.04532 16.8537L4.0367 17.0475L4.03167 17.2421L4.03024 17.4352V17.5783L4.03455 17.7186L4.04101 17.8553L4.04892 17.9884L4.05969 18.1186L4.07263 18.2459L4.08771 18.3703L4.10567 18.491L4.11933 18.5756L4.13513 18.6566L4.15166 18.7347L4.17034 18.8078L4.18901 18.8772L4.21057 18.943L4.23284 19.0045L4.25655 19.0624L4.2817 19.1166L4.309 19.1672L4.33702 19.2121L4.34348 19.2215L4.37222 19.2547L4.40383 19.2851L4.43616 19.3111L4.46706 19.3314L4.47568 19.3357L4.50298 19.3487L4.51088 19.3516L4.53818 19.3603L4.54968 19.3632L4.57698 19.3675H4.58775L4.61506 19.3683H4.61434Z" fill="#FFDDC7"></path>
                                    </svg></a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/meowsi">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="58" height="28" viewBox="0 0 58 28" fill="none">
                                        <rect width="58" height="28" rx="5" fill="#242831"></rect>
                                        <path d="M12.03 10.3909H13.674C13.9386 10.3909 14.1593 10.6116 14.1593 10.8762V17.6186C14.1593 17.8945 13.9386 18.1152 13.674 18.1152H12.3717C12.0958 18.1152 11.8751 17.8945 11.8751 17.6186V13.8778L10.1758 16.8355C10.0987 16.9571 9.97703 17.0343 9.83343 17.0343H9.59078C9.44718 17.0343 9.32552 16.9571 9.24841 16.8355L7.54916 13.8778V17.6186C7.54916 17.8945 7.32845 18.1152 7.05255 18.1152H5.7502C5.48561 18.1152 5.26489 17.8945 5.26489 17.6186V10.8762C5.26489 10.6109 5.48561 10.3909 5.7502 10.3909H7.39426C7.61498 10.3909 7.80245 10.5012 7.91281 10.6887L9.71178 13.8558L11.5107 10.6887C11.6211 10.5012 11.8086 10.3909 12.0293 10.3909" fill="#FFFDF0"></path>
                                        <path d="M20.1297 16.2398C20.3943 16.2398 20.615 16.4492 20.615 16.7251V17.6186C20.615 17.8945 20.3943 18.1152 20.1297 18.1152H15.859C15.5938 18.1152 15.373 17.8945 15.373 17.6186V10.8761C15.373 10.6109 15.5938 10.3901 15.859 10.3901H20.0194C20.2953 10.3901 20.516 10.6109 20.516 10.8761V11.7809C20.516 12.0462 20.2953 12.2662 20.0194 12.2662H17.658V13.3259H19.677C19.9416 13.3259 20.1623 13.5466 20.1623 13.8112V14.617C20.1623 14.8929 19.9416 15.1136 19.677 15.1136H17.658V16.2391H20.1297V16.2398Z" fill="#FFFDF0"></path>
                                        <path d="M41.0734 10.3908H42.6291C42.8943 10.3908 43.0818 10.6448 43.004 10.8987L40.9956 17.6963C40.9185 17.939 40.6865 18.1158 40.4219 18.1158H39.2858C39.0205 18.1158 38.7892 17.9397 38.7227 17.6857L37.641 13.8345L36.5594 17.6857C36.4823 17.9397 36.2503 18.1158 35.9857 18.1158H34.8495C34.5956 18.1158 34.3642 17.9397 34.2871 17.6963L32.2787 10.8987C32.2016 10.6448 32.3891 10.3908 32.6537 10.3908H34.2093C34.43 10.3908 34.6288 10.545 34.684 10.7658L35.6333 14.7712L36.7695 10.7431C36.8247 10.5337 37.0234 10.3901 37.2441 10.3901H38.0386C38.2593 10.3901 38.4468 10.5337 38.5133 10.7431L39.6388 14.7712L40.5988 10.7658C40.6426 10.545 40.8414 10.3908 41.0734 10.3908Z" fill="#FFFDF0"></path>
                                        <path d="M49.5587 15.7538C49.5587 17.0894 48.3999 18.2481 46.5238 18.2481C45.2547 18.2481 43.8752 17.8173 43.3899 16.5928C43.3015 16.3834 43.4119 16.14 43.6326 16.0742L44.8685 15.688C45.0453 15.6328 45.2215 15.7099 45.3212 15.8648C45.498 16.1407 45.8836 16.3508 46.4248 16.3508C47.0204 16.3508 47.2744 16.0749 47.2744 15.7884C47.2744 15.325 46.7007 15.2804 45.9282 15.093C44.4277 14.7287 43.5774 14.1217 43.5774 12.7096C43.5774 11.2976 44.8133 10.2485 46.5125 10.2485C47.7151 10.2485 48.7855 10.8003 49.2163 11.86C49.3047 12.0807 49.1724 12.3234 48.9404 12.3892L47.7151 12.687C47.5496 12.7203 47.3841 12.6651 47.2957 12.5328C47.1634 12.3234 46.9207 12.1685 46.5345 12.1685C46.0817 12.1685 45.762 12.356 45.762 12.709C45.762 13.1504 46.4354 13.2056 47.0311 13.3711C48.9184 13.901 49.558 14.5299 49.558 15.7545" fill="#FFFDF0"></path>
                                        <path d="M50.8168 10.3909H52.1192C52.3951 10.3909 52.6158 10.6116 52.6158 10.8762V17.6186C52.6158 17.8945 52.3951 18.1152 52.1192 18.1152H50.8168C50.5516 18.1152 50.3315 17.8945 50.3315 17.6186V10.8762C50.3315 10.6109 50.5523 10.3909 50.8168 10.3909Z" fill="#FFFDF0"></path>
                                        <path d="M28.6066 13.9321C28.5933 13.9135 28.574 13.9008 28.5514 13.8922C28.5441 13.8895 28.5374 13.8849 28.5294 13.8836C28.5248 13.8829 28.5015 13.8789 28.4643 13.8756C28.4517 13.8743 28.4377 13.8736 28.4224 13.8729C28.2835 13.8656 28.0308 13.8749 27.7955 13.9999C27.7171 14.0411 27.6399 14.0956 27.5701 14.1668C27.5243 14.2133 27.5243 14.2891 27.5715 14.335C27.5947 14.3576 27.6246 14.3695 27.6552 14.3695C27.6705 14.3695 27.6858 14.3662 27.7004 14.3602C27.7144 14.3542 27.7284 14.3456 27.7397 14.3336C28.0242 14.0451 28.4836 14.1169 28.4896 14.1182C28.5055 14.1209 28.5215 14.1202 28.5368 14.1169C28.582 14.1063 28.6185 14.0697 28.6272 14.0212C28.6312 13.9979 28.6258 13.9753 28.6172 13.9554C28.6139 13.9481 28.6119 13.9394 28.6066 13.9328" fill="#FFFDF0"></path>
                                        <path d="M25.4538 14.1283C25.38 14.0452 25.2962 13.9827 25.2105 13.9355C24.8867 13.756 24.5284 13.7952 24.5098 13.7972C24.4911 13.7999 24.4752 13.8065 24.4606 13.8165C24.4233 13.8404 24.4007 13.8836 24.406 13.9302C24.4074 13.9408 24.412 13.9501 24.416 13.9601C24.424 13.9794 24.4346 13.9973 24.4506 14.0093C24.4745 14.0279 24.5058 14.0379 24.5383 14.0339C24.5403 14.0339 24.6062 14.0266 24.7019 14.0332C24.8621 14.0445 25.1061 14.0964 25.2763 14.2872C25.2995 14.3138 25.3321 14.3271 25.3654 14.3271C25.3933 14.3271 25.4219 14.3171 25.4445 14.2971C25.4598 14.2832 25.4691 14.2659 25.4757 14.2479C25.4883 14.214 25.4837 14.1761 25.4631 14.1449C25.4598 14.1396 25.4584 14.1336 25.4538 14.1289" fill="#FFFDF0"></path>
                                        <path d="M27.575 15.1376C27.5644 15.1249 27.5518 15.115 27.5378 15.1083C27.5238 15.101 27.5092 15.097 27.4939 15.0957C27.4633 15.093 27.4321 15.1023 27.4068 15.1236C27.3796 15.1469 27.353 15.1662 27.3277 15.1821C27.3025 15.1981 27.2779 15.2114 27.2546 15.2207C27.2081 15.2406 27.1648 15.2486 27.1256 15.2493C27.0671 15.2499 27.0173 15.2333 26.976 15.212C26.9621 15.2047 26.9495 15.1974 26.9375 15.1901C26.9016 15.1675 26.8657 15.1336 26.8311 15.0937C26.8072 15.0664 26.7846 15.0365 26.7633 15.0059C26.752 14.99 26.7407 14.9747 26.7307 14.9587C26.7886 14.9341 26.8617 14.8816 26.8969 14.7806C26.9003 14.7713 26.9049 14.7639 26.9076 14.754C26.9202 14.7034 26.9122 14.6636 26.8909 14.633C26.8803 14.6177 26.8664 14.6044 26.8497 14.5931C26.8165 14.5705 26.7739 14.5552 26.7281 14.5452C26.7055 14.5406 26.6815 14.5366 26.6583 14.5339C26.6117 14.5286 26.5659 14.5266 26.528 14.5266C26.4143 14.5266 26.2295 14.5406 26.165 14.633C26.1543 14.6483 26.147 14.6662 26.1437 14.6862C26.141 14.7061 26.1417 14.7287 26.1484 14.754C26.1743 14.857 26.2587 14.9335 26.3598 14.974C26.3146 15.0897 26.2687 15.1362 26.2394 15.1568C26.2341 15.1602 26.2288 15.1648 26.2248 15.1668C26.0865 15.238 25.9768 15.2433 25.8997 15.23C25.8691 15.2247 25.8452 15.2167 25.8253 15.208C25.812 15.2021 25.8013 15.1974 25.7927 15.1921C25.7787 15.1841 25.7694 15.1775 25.7674 15.1761C25.7428 15.1548 25.7116 15.1455 25.6817 15.1475C25.6664 15.1489 25.6517 15.1529 25.6378 15.1595C25.6238 15.1662 25.6112 15.1755 25.6006 15.1881C25.5786 15.2127 25.5693 15.2439 25.5713 15.2745C25.572 15.2898 25.576 15.3044 25.5826 15.3184C25.5893 15.3324 25.5986 15.345 25.6112 15.3563C25.6152 15.3603 25.6571 15.3955 25.7302 15.4268C25.7794 15.4474 25.8419 15.4666 25.917 15.4726C25.9775 15.4773 26.0473 15.4706 26.1231 15.4533C26.1889 15.4387 26.2581 15.4175 26.3338 15.3782C26.3558 15.3669 26.3771 15.353 26.3977 15.3363C26.4176 15.3197 26.4369 15.3011 26.4555 15.2798C26.4921 15.2373 26.5253 15.1854 26.5546 15.1236C26.623 15.2227 26.7121 15.329 26.8112 15.3915C26.8943 15.4434 27.0006 15.4873 27.1243 15.4873C27.2479 15.4873 27.4015 15.4401 27.5611 15.3044C27.5737 15.2938 27.5837 15.2812 27.5903 15.2672C27.5976 15.2532 27.6016 15.2386 27.603 15.2233C27.6049 15.1994 27.5976 15.1761 27.5857 15.1548C27.5823 15.1489 27.5804 15.1422 27.5757 15.1362" fill="#FFFDF0"></path>
                                        <path d="M26.5317 9C23.4018 9 21.166 11.152 21.166 13.9927C21.166 16.8334 23.4018 19 26.5317 19C29.6616 19 31.8973 16.848 31.8973 13.9927C31.8973 11.1373 29.6616 9 26.5317 9ZM30.3742 14.718C30.3742 14.718 30.3709 14.718 30.3689 14.718L30.0445 14.704C30.0232 14.8151 29.9973 14.9221 29.9674 15.0258L30.204 15.065C30.2685 15.0757 30.3124 15.1375 30.3018 15.202C30.2918 15.2598 30.2413 15.301 30.1848 15.301C30.1781 15.301 30.1721 15.301 30.1655 15.2997L29.8903 15.2538C29.6423 15.8994 29.1922 16.3853 28.546 16.7024C27.8579 17.0402 27.0868 17.1106 26.5609 17.1106C25.9912 17.1106 25.1588 17.0275 24.4315 16.6326C23.8372 16.3095 23.4264 15.8402 23.2036 15.2319L22.9969 15.2751C22.9889 15.2771 22.9803 15.2778 22.9723 15.2778C22.9171 15.2778 22.8679 15.2392 22.856 15.1834C22.8427 15.1189 22.8839 15.0557 22.9477 15.0424L23.1305 15.0039C23.1033 14.9041 23.08 14.8011 23.062 14.6947L22.6931 14.7093H22.6884C22.6246 14.7093 22.5721 14.6588 22.5694 14.595C22.5668 14.5292 22.618 14.474 22.6838 14.4713L23.0301 14.4581C22.9617 13.766 23.1338 13.0274 23.5573 12.2024C23.5646 12.1844 23.5852 12.1159 23.6065 12.0488C23.8631 11.2185 23.9589 11.0629 24.0765 11.0297C24.0985 11.0237 24.1217 11.0203 24.145 11.0203C24.3072 11.0203 24.4588 11.1706 24.6197 11.3295C24.7307 11.4392 24.8823 11.7563 24.9634 11.7563C24.9687 11.7563 24.9727 11.7563 24.9767 11.7543C25.4753 11.5675 25.9998 11.3036 26.5809 11.2929C27.1572 11.2823 27.6126 11.5615 28.1259 11.7317C28.1917 11.7317 28.3353 11.4086 28.421 11.3155C28.5646 11.1586 28.7009 11.0104 28.8518 11.0104C28.893 11.0104 28.9316 11.021 28.9668 11.0423C29.1304 11.1407 29.2368 11.4611 29.3411 11.8088C29.3577 11.8646 29.3764 11.9278 29.3843 11.9458C29.7207 12.4949 30.1681 13.5958 30.0811 14.4667L30.3795 14.48C30.4454 14.4826 30.4959 14.5385 30.4932 14.6043C30.4906 14.6681 30.4374 14.718 30.3742 14.718Z" fill="#FFFDF0"></path>
                                    </svg></a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/dashdog">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="28" viewBox="0 0 41 28" fill="none">
                                        <g clip-path="url(#clip0_712_10220)">
                                            <rect width="41" height="28" rx="5" fill="#553F8E"></rect>
                                            <path d="M15.4374 12.4072C15.4772 12.4101 15.5165 12.4125 15.5558 12.4145C15.6878 12.4218 15.8234 12.4257 15.9613 12.4257C16.3321 12.4257 16.6929 12.3974 17.044 12.3403C17.3956 12.2831 17.727 12.1957 18.0388 12.0771C18.3506 11.9585 18.6373 11.8071 18.8991 11.623C19.1608 11.439 19.3866 11.2187 19.5762 10.9629C19.7657 10.7071 19.9135 10.4146 20.0195 10.0855C20.1256 9.75642 20.1781 9.38729 20.1781 8.97813C20.1781 8.54554 20.1069 8.15786 19.9641 7.81559C19.8212 7.47333 19.6218 7.18379 19.3665 6.94699C19.1107 6.71018 18.8063 6.52904 18.4532 6.40307C18.1002 6.27758 17.7138 6.2146 17.293 6.2146C16.9547 6.2146 16.6144 6.23559 16.2717 6.27807C16.0036 6.31127 15.7409 6.36303 15.4846 6.43285C15.3574 6.46752 15.2705 6.58421 15.268 6.71506L15.1551 12.1005C15.1517 12.2607 15.2759 12.3954 15.4364 12.4067L15.4374 12.4072ZM17.3337 8.36781C17.3465 8.17007 17.5488 8.02994 17.7339 8.10367C17.7633 8.11538 17.7918 8.12857 17.8188 8.14273C17.9485 8.21157 18.055 8.3019 18.1385 8.41469C18.2224 8.52747 18.2823 8.65686 18.3192 8.80285C18.356 8.94933 18.3727 9.10118 18.3697 9.25888V9.3204C18.3639 9.48983 18.3324 9.65486 18.275 9.81403C18.2175 9.97369 18.137 10.1182 18.0324 10.2481C17.9278 10.3785 17.8036 10.4878 17.6597 10.5772C17.6583 10.5782 17.6568 10.5791 17.6553 10.5796C17.4525 10.7041 17.1928 10.5342 17.208 10.2974L17.3332 8.36781H17.3337Z" fill="white"></path>
                                            <path d="M19.9332 12.4305L21.6243 12.5955C21.7588 12.6087 21.8821 12.5198 21.911 12.3885L22.0343 11.8353C22.0613 11.7137 22.1698 11.6273 22.295 11.6273H22.8808C23.002 11.6273 23.1076 11.7083 23.139 11.8246L23.2908 12.3934C23.3251 12.5223 23.4503 12.6058 23.5829 12.5887L25.2293 12.3773C25.3918 12.3563 25.4974 12.1966 25.4517 12.0399L23.877 6.63584C23.8427 6.51768 23.7307 6.4381 23.607 6.44445L21.5541 6.54698C21.4411 6.55284 21.3439 6.62852 21.3115 6.73642L19.703 12.0902C19.6548 12.2503 19.7658 12.4144 19.9327 12.4305H19.9332ZM22.5925 8.7583L22.9279 10.2846H22.2665L22.593 8.7583H22.5925Z" fill="white"></path>
                                            <path d="M25.9941 9.6905C26.1424 9.84674 26.3206 9.96881 26.5278 10.0567C26.7355 10.1446 26.9653 10.1885 27.2182 10.1885H27.3591C27.418 10.1885 27.4813 10.1915 27.5486 10.1973C27.6164 10.2032 27.6851 10.2124 27.7558 10.2256C27.8265 10.2388 27.8894 10.2579 27.9453 10.2828C28.0013 10.3077 28.047 10.3399 28.0823 10.3794C28.1177 10.419 28.1354 10.4663 28.1354 10.522C28.1354 10.604 28.1103 10.667 28.0602 10.7105C28.0102 10.7544 27.9493 10.7871 27.8771 10.8091C27.8049 10.8311 27.7293 10.8443 27.6498 10.8486C27.5702 10.853 27.5025 10.855 27.447 10.855C27.1529 10.855 26.8538 10.8164 26.5494 10.7388C26.4782 10.7207 26.4085 10.7007 26.3407 10.6787C26.0167 10.5738 25.6769 10.7832 25.6405 11.1206L25.5654 11.8213C25.5404 12.0542 25.671 12.2748 25.8885 12.3642C25.9116 12.3735 25.9347 12.3832 25.9582 12.3925C26.1212 12.4579 26.2911 12.5195 26.4679 12.5766C26.6442 12.6337 26.8185 12.6811 26.9908 12.7192C27.1627 12.7572 27.3208 12.7763 27.4651 12.7763C27.8388 12.7763 28.1879 12.7265 28.5129 12.6274C28.838 12.5278 29.1218 12.3788 29.3644 12.1801C29.6069 11.9814 29.7979 11.7319 29.9379 11.4321C30.0778 11.1323 30.1475 10.7822 30.1475 10.3814C30.1475 10.1475 30.1132 9.93317 30.0439 9.73884C29.9752 9.54451 29.875 9.37704 29.7439 9.23642C29.6128 9.0958 29.4537 8.98351 29.2652 8.89855C29.0771 8.81359 28.865 8.76428 28.6298 8.74963C28.5827 8.74377 28.5223 8.74182 28.4491 8.74279C28.3755 8.74426 28.2964 8.74426 28.211 8.74279C28.1255 8.74133 28.0396 8.73645 27.9532 8.72766C27.8663 8.71887 27.7872 8.70373 27.7151 8.68176C27.6429 8.65979 27.584 8.62903 27.5388 8.58948C27.4931 8.54993 27.4691 8.49818 27.4661 8.43373C27.4632 8.37807 27.4779 8.32973 27.5103 8.2892C27.5427 8.24819 27.5854 8.21548 27.638 8.19058C27.691 8.16567 27.7514 8.14614 27.8187 8.1315C27.8864 8.11685 27.9532 8.10611 28.0195 8.09878C28.0858 8.09146 28.1491 8.08707 28.209 8.0856C28.2689 8.08414 28.3185 8.08316 28.3568 8.08316C28.5655 8.08316 28.7796 8.10611 28.9986 8.15152C29.0128 8.15444 29.0265 8.15737 29.0403 8.1603C29.3536 8.2272 29.656 8.01285 29.6855 7.69597L29.7567 6.93917C29.7798 6.69163 29.6285 6.4558 29.3884 6.38695L29.384 6.38549C29.2401 6.34448 29.0923 6.31079 28.9406 6.28442C28.7894 6.25805 28.6372 6.23999 28.484 6.22974C28.3313 6.21948 28.1825 6.2146 28.0386 6.2146C27.7151 6.2146 27.4018 6.26587 27.0988 6.36791C26.7959 6.47045 26.5278 6.61741 26.2941 6.80881C26.0604 7.00021 25.8733 7.23262 25.7338 7.50604C25.5944 7.77946 25.5242 8.08853 25.5242 8.43373C25.5242 8.68518 25.5654 8.91857 25.6474 9.1334C25.7299 9.34823 25.8453 9.53426 25.9936 9.6905H25.9941Z" fill="white"></path>
                                            <path d="M30.8774 12.7154H31.8952C32.1545 12.7154 32.3666 12.5108 32.3749 12.2535L32.4221 10.7946H33.4365L33.4498 12.3248C33.4522 12.5958 33.6805 12.8106 33.9526 12.7975L35.1919 12.7384C35.4521 12.7262 35.6544 12.5099 35.649 12.2511L35.5287 6.91591C35.5228 6.66152 35.3176 6.45597 35.0613 6.44962L33.9982 6.42179C33.7287 6.41495 33.5062 6.62979 33.5057 6.89784L33.4984 9.79516H32.5193L32.6317 7.12049C32.6425 6.8578 32.4383 6.63565 32.1741 6.62393L31.0409 6.57168C30.7723 6.55948 30.5459 6.76845 30.5391 7.03553L30.3981 12.2262C30.3908 12.4947 30.6078 12.7164 30.8778 12.7164L30.8774 12.7154Z" fill="white"></path>
                                            <path d="M20.1185 14.415C19.7847 14.1054 19.3869 13.8691 18.9259 13.7046C18.4648 13.5405 17.9601 13.458 17.4111 13.458C16.9697 13.458 16.5248 13.4858 16.0775 13.541C15.7024 13.5874 15.3361 13.6616 14.9782 13.7632C14.8549 13.7978 14.7709 13.9111 14.768 14.0381L14.6168 21.2398C14.6133 21.3961 14.7346 21.5255 14.8908 21.5382C14.9752 21.545 15.0582 21.5504 15.1407 21.5553C15.3135 21.565 15.4903 21.5694 15.6705 21.5694C16.1541 21.5694 16.6255 21.5323 17.0846 21.4576C17.5437 21.3834 17.9763 21.2687 18.3838 21.1139C18.7908 20.9591 19.165 20.7614 19.5072 20.5211C19.849 20.2804 20.1436 19.9933 20.3915 19.6589C20.639 19.3249 20.832 18.9426 20.9704 18.5134C21.1089 18.0838 21.1776 17.6018 21.1776 17.0672C21.1776 16.5018 21.0848 15.996 20.8983 15.5492C20.7117 15.1025 20.4519 14.7245 20.1176 14.415H20.1185ZM18.8169 17.514C18.809 17.7356 18.7678 17.95 18.6931 18.1585C18.6185 18.3669 18.5124 18.5554 18.3764 18.7258C18.2399 18.8957 18.0779 19.0388 17.8898 19.1555C17.8304 19.1921 17.7695 19.2248 17.7062 19.2531C17.5034 19.3444 17.2746 19.1882 17.2888 18.967L17.472 16.1429C17.4838 15.9613 17.6591 15.8309 17.8358 15.8763C17.9301 15.9003 18.0175 15.9335 18.0971 15.9759C18.266 16.0658 18.4049 16.1839 18.5144 16.3309C18.6239 16.4779 18.7025 16.6468 18.7506 16.8377C18.7987 17.0286 18.8203 17.2274 18.8169 17.4334V17.5135V17.514Z" fill="white"></path>
                                            <path d="M27.6219 14.9003C27.2973 14.5815 26.9055 14.3359 26.4469 14.164C25.9878 13.9922 25.4801 13.9062 24.9233 13.9062C24.5776 13.9062 24.2491 13.9541 23.9383 14.0493C23.627 14.145 23.3383 14.2783 23.0712 14.4502C22.8041 14.622 22.5635 14.8266 22.3484 15.0629C22.1334 15.2997 21.9497 15.5595 21.7985 15.8417C21.6468 16.1244 21.5304 16.4252 21.4499 16.744C21.3694 17.0628 21.3286 17.3885 21.3286 17.7205C21.3286 18.0525 21.3718 18.387 21.4582 18.7C21.5447 19.0129 21.6654 19.3064 21.8211 19.5793C21.9767 19.8522 22.1648 20.1008 22.3858 20.3239C22.6067 20.547 22.8532 20.7384 23.1262 20.8966C23.3987 21.0553 23.6914 21.1784 24.0046 21.2662C24.3174 21.3541 24.6469 21.3981 24.9925 21.3981C25.3382 21.3981 25.6878 21.3512 26.0065 21.2579C26.3251 21.1642 26.6202 21.0333 26.8908 20.8654C27.1613 20.6974 27.4054 20.4958 27.6224 20.2609C27.8389 20.0261 28.0235 19.7673 28.1753 19.4846C28.327 19.2019 28.4434 18.8997 28.5239 18.5769C28.6044 18.2542 28.6452 17.9192 28.6452 17.5716C28.6452 17.014 28.5558 16.5091 28.3771 16.0565C28.1983 15.6039 27.9469 15.2187 27.6224 14.8994L27.6219 14.9003ZM26.006 18.2083C25.952 18.365 25.8754 18.5032 25.7757 18.6238C25.6755 18.7444 25.5538 18.8396 25.4099 18.9104C25.266 18.9812 25.1035 19.0163 24.9233 19.0163C24.7431 19.0163 24.5845 18.9763 24.448 18.8962C24.3115 18.8162 24.1976 18.7112 24.1053 18.5813C24.013 18.4514 23.9442 18.3064 23.8981 18.1458C23.8519 17.9856 23.8288 17.825 23.8288 17.6649C23.8288 17.5047 23.8558 17.3372 23.9094 17.1864C23.9634 17.0355 24.041 16.9037 24.1426 16.7914C24.2442 16.6786 24.3665 16.5897 24.5084 16.5248C24.6503 16.4598 24.8118 16.4276 24.992 16.4276C25.1722 16.4276 25.3254 16.4647 25.4614 16.5394C25.5975 16.6141 25.7119 16.7113 25.8042 16.8319C25.8965 16.952 25.9662 17.0897 26.0143 17.2445C26.062 17.3992 26.0865 17.5584 26.0865 17.723C26.0865 17.8875 26.0595 18.053 26.006 18.2097V18.2083Z" fill="white"></path>
                                            <path d="M35.9376 16.8946C35.9347 16.731 35.7967 16.6021 35.6322 16.608C35.1535 16.6256 34.6772 16.6397 34.2039 16.6509C33.7232 16.6622 33.242 16.6754 32.7613 16.6905C32.6071 16.6954 32.4824 16.8184 32.4765 16.9717L32.4303 18.1186C32.4239 18.2827 32.5541 18.4204 32.7195 18.4228L33.4963 18.4355C33.6628 18.4385 33.7939 18.5776 33.785 18.7431C33.7801 18.8398 33.7295 18.9306 33.6446 18.9785C33.5641 19.0239 33.4752 19.0585 33.377 19.0825C33.2213 19.1206 33.0706 19.1396 32.9248 19.1396C32.7097 19.1396 32.5207 19.0957 32.3572 19.0078C32.1937 18.9199 32.0577 18.8047 31.9482 18.6611C31.8387 18.518 31.7572 18.354 31.7031 18.1685C31.6491 17.9834 31.6226 17.7915 31.6226 17.5928C31.6226 17.2759 31.6801 16.9913 31.7955 16.7393C31.9108 16.4874 32.067 16.2735 32.2649 16.0978C32.4622 15.922 32.695 15.7877 32.9616 15.694C33.2287 15.6002 33.5155 15.5533 33.8228 15.5533C34.0418 15.5533 34.2652 15.568 34.494 15.5963C34.608 15.6105 34.7199 15.6315 34.8309 15.6583C35.0047 15.7008 35.1736 15.5709 35.1864 15.3937L35.3067 13.7644C35.3155 13.6438 35.2497 13.529 35.1397 13.4778C35.0445 13.4333 34.9433 13.3943 34.8373 13.3596C34.6605 13.3025 34.4793 13.2576 34.2927 13.2248C34.1061 13.1926 33.9191 13.1697 33.731 13.156C33.543 13.1428 33.3662 13.136 33.2012 13.136C32.7598 13.136 32.3449 13.1956 31.957 13.3137C31.5691 13.4319 31.2121 13.5984 30.8856 13.8122C30.5591 14.0261 30.2674 14.2809 30.0101 14.5768C29.7529 14.8727 29.5348 15.1974 29.3566 15.5504C29.1779 15.9034 29.0404 16.2799 28.9446 16.6788C28.8489 17.0777 28.8008 17.4854 28.8008 17.9014C28.8008 18.4477 28.8965 18.9575 29.089 19.4311C29.281 19.9047 29.5471 20.3163 29.8869 20.6654C30.2267 21.015 30.6313 21.2889 31.0997 21.4876C31.5681 21.6863 32.0807 21.7855 32.638 21.7855C32.9262 21.7855 33.2292 21.7576 33.5484 21.7025C33.867 21.6468 34.1783 21.5643 34.4818 21.4534C34.7852 21.3426 35.0695 21.2035 35.3342 21.0355C35.5649 20.889 35.7643 20.7206 35.9307 20.5306C35.9779 20.4769 36.0014 20.4061 36 20.3344L35.9381 16.8941L35.9376 16.8946Z" fill="white"></path>
                                            <path d="M7.76689 6.44911C8.14988 7.10679 8.28883 7.27963 8.69294 7.55989C9.28068 6.77917 9.76678 6.64636 10.7365 7.0521C11.2094 7.24985 11.583 7.01988 11.9503 6.80065C12.3117 6.58435 12.6264 6.52967 12.8459 6.95396C13.0924 7.97247 12.2223 8.35331 11.7004 8.80348C12.8145 9.08032 12.9534 8.66482 13.1209 9.05933C13.1277 9.25365 12.4084 9.74875 12.0063 9.98067C11.6876 10.1643 11.3881 10.3864 11.0999 10.6164C10.8357 10.8268 10.8774 11.067 11.0738 11.3209C11.3144 11.632 11.53 11.9615 11.7745 12.3087C12.4384 11.9596 13.0909 11.8858 13.7081 12.3629C13.8471 12.4703 13.9796 12.606 14.0651 12.7564C14.1274 12.8653 14.1628 13.0538 14.1073 13.1451C14.0602 13.2232 13.8613 13.2525 13.7386 13.2359C12.6122 13.086 12.2734 13.2476 11.7951 14.2788C11.4254 15.0761 11.118 15.9018 10.7449 16.6971C10.3673 17.5008 9.81146 18.1258 8.92715 18.4431C8.21322 18.6995 7.96084 19.2746 8.18572 20.0051C8.31093 20.4113 8.50586 20.7965 8.68508 21.2291C8.34137 21.5665 7.96379 21.3507 7.73498 21.0973C7.4443 20.7751 7.21156 20.3625 7.07555 19.9494C6.78094 19.0544 6.45246 18.2195 5.73116 17.5408C5.16012 17.0033 4.94113 16.247 5.01331 15.4076C5.12968 15.6103 5.24604 15.8124 5.3629 16.015C5.85883 16.8739 6.52218 16.992 7.1109 16.2162C8.18179 14.8037 8.78623 13.2115 8.56429 11.403C8.53139 11.133 8.38311 10.8532 8.21911 10.6276C7.32989 9.40599 7.29356 8.03057 7.40993 6.62097C7.41926 6.41542 7.62793 6.27675 7.76738 6.44959L7.76689 6.44911Z" fill="white"></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_712_10220">
                                                <rect width="41" height="28" fill="white"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg></a>
                            </li>
                        </ul>

                    </div>
                    <div class="mh_menu_foote">
                        <ul>
                           <!-- <li>
                                <a href="https://petadoption.headsupfortails.com/" target="_blank">Adopt a Pet</a>
                            </li> -->
                            <li>
                                <a href="https://headsupfortails.clickpost.ai/" target="_blank">Track Order</a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/contact-us">Contact Us</a>
                            </li>
                            <li>
                                <a href="https://headsupfortails.com/pages/contact-us">FAQs &amp; Exchange Policy</a>
                            </li>
                        </ul>
                    </div>
        </div>
    </div>

     <script>
        \$(function () {

            // Open Menu
            \$(".openMenu, .openMenuipad").on("click", function () {
                \$(".mh_menu").addClass("open");
                \$(".mh_overlay").addClass("show");
                \$('body').addClass('fixedoverlay');
            });

            // Close Menu
            \$(".mh_overlay").on("click", function () {
                \$(".mh_menu").removeClass("open");
                \$(this).removeClass("show");
                \$(".mh_submenu").remove(); // reset
                   \$('body').removeClass('fixedoverlay');
            });

            // Forward navigation
            \$(".mh_menu").on("click", ".mh_item", function (e) {
                let \$li = \$(this).parent("li");
                let \$submenu = \$li.children("ul");

                if (\$submenu.length) {
                    e.stopPropagation();

                    let title = \$(this).text().trim();
                  let topmenutitle  = title.replace('›', '').replace('NEW', '');
                    let \$clone = \$submenu.clone();

        let \$wrapper = \$("<div class='mh_submenu'><div class='mh_subheader'> <img src='https://cdn.shopify.com/s/files/1/0086/0795/7054/files/arrowVector.svg?v=1757075550'><span>" + topmenutitle + "</span></div></div>");
                    \$wrapper.append(\$clone);
                    \$(".mh_menu").append(\$wrapper);

                    // slide animation
                    setTimeout(() => \$wrapper.addClass("active"), 10);
                }
            });

            // Back navigation
            \$(".mh_menu").on("click", ".mh_subheader", function () {
                let \$submenu = \$(this).parent(".mh_submenu");
                \$submenu.removeClass("active");
                setTimeout(() => \$submenu.remove(), 300);
            });

        });
    </script>

       
      </div>



</div>` }} />
  );
}

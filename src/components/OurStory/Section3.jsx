import React from 'react'
import Button from '../../components/Button/Button';

const Section3 = () => {
  return (
    <div className='flex flex-col justify-center items-center bg-[#E4DFDC] px-12 py-0'>
      <h1 className='font-cormorant cutom-taille-2 mb-20 mt-5'>OUR TEAM</h1>

      <div className='flex justify-start max-w-full gap-5 max-h-2/3 mb-20'>
        
        {/* Image à gauche */}
        <div className='w-1/2 px-8 pr-12'>
          <img className='w-full h-auto' src="/aboutsection.jpg" alt="luxury real estate" />
        </div>

        {/* Texte à droite */}
        <div className='w-1/2 flex flex-col mt-7 text-left'>
          <h3 className='font-mulish cutom-taille-12'>Zay</h3>
          <h1 className='font-cormorant cutom-taille-2 mb-4'>Co-Founder | CEO</h1>
          
          <p className='font-mulish cutom-taille-3 mb-4'>
            Zay Brown, a dynamic force in the world of <br /> real estate. With 5 years of valuable experience in Dubai real estate, Zay brings a wealth of knowledge <br /> and expertise to the table. You may recognize Zay as the lead star of the <br /> popular TV show, Million Dollar Listing. <br /><br />
            Zay's journey began with a strong educational background, having graduated <br /> from Southampton University in the UK with a degree in Politics and <br /> International Relations before pursuing a career in law. However, Zay's <br /> passion for real estate led her to explore new horizons and embark on a <br /> successful career in the industry.
          </p>

          {/* Boutons alignés sur une ligne */}
          <div className='flex gap-4'>
            <Button label="FULL STORY" color="dark" />
            <Button label="OPEN PERSONAL BIO" color="dark" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section3

interface WelcomeCardsProps {
  title: string
  desc: string
  subDesc?: string
  image?: string
}

const WelcomeCard = ({ title, desc, subDesc, image }: WelcomeCardsProps) => {
  return (
    <div
      className={`${!subDesc && 'pb-19.25'} w-full overflow-hidden bg-primary pt-7.5 pb-4 pl-11.5 relative rounded-2xl`}
    >
      <div>
        <h2 className="text-2xl font-semibold leading-normal text-white">
          {title || 'Welcome back, Jhon!'}
        </h2>
        <p className="mt-1.5 text-white">
          {desc ||
            'Find all of your services request and transaction histories here.'}{' '}
        </p>
        {subDesc && <p className="text-white text-xs mt-10.5">{subDesc}</p>}
      </div>
      <img
        className="max-w-170 absolute -right-35 top-1/2 -translate-y-1/2"
        src={image || '/images/right-side-rocket.png'}
        alt="right side"
      />
    </div>
  )
}

export default WelcomeCard

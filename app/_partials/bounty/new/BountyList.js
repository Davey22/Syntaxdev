import BountyCard from './BountyCard';

const BountyList = () => {
  const bounties = [
    {
      title: 'New Blockchain Platform',
      due: 'due 3 hours ago',
      status: 'open',
      description: 'Looking for experienced blockchain developers.',
      username: 'JohnDoe',
      price: 800,
    },
    {
      title: 'AI-Powered eCommerce Platform',
      due: 'due 1 days ago',
      status: 'open',
      description: 'Need AI integration for eCommerce. apply now',
      username: 'Dervy',
      price: 1000,
    },
    {
      title: 'Custom Mobile App Development',
      due: 'due 2 days ago',
      status: 'open',
      description: 'Developing a custom app for education. and get money after',
      username: 'TechGuru',
      price: 700,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {bounties.map((bounty, index) => (
        <BountyCard
          key={index}
          title={bounty.title}
          due={bounty.due}
          status={bounty.status}
          description={bounty.description}
          username={bounty.username}
          price={bounty.price}
        />
      ))}
    </div>
  );
};

export default BountyList;

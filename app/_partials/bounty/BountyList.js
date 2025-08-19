import BountyCard from '@/app/_partials/bounty/BountyCard';

const BountyList = () => {
  const bounties = [
    {
      title: 'Blockchain Developer e-commerce ecosystem',
      due: 'due 1 week ago',
      status: 'open',
      lang: 'WEB3',
      color: 'd84f3d',
      description: 'I have an ai app with thousands of users',
      username: 'SuleHokage',
      price: 500,
    },
    {
      title: 'Python Developer to Build RAG Pipeline',
      due: 'due 1 month ago',
      status: 'open',
      lang: 'Python',
      color: '13b105',
      description: 'We need a sophisticated RAG pipeline',
      username: '0days',
      price: 300,
    },
    {
      title: 'iOS SwiftUI app similar to Camera app',
      due: 'due 5 weeks ago',
      status: 'open',
      lang: 'Swift',
      color: '6585d6',
      description: 'We need a sophisticated RAG pipeline',
      username: 'HateMondays',
      price: 300,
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
          lang={bounty.lang}
          color={bounty.color}
          description={bounty.description}
          username={bounty.username}
          price={bounty.price}
        />
      ))}
    </div>
  );
};

export default BountyList;

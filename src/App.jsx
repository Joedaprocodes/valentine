import { useState } from 'react';
import './App.css';

function App() {
  const steps = [
    {
      id: 1,
      title: "Will you be my valentine?",
      image: "beg1.webp",
      positive: "Of course",
      negative: "No!"
    },
    {
      id: 2,
      title: "Wait, are you actually serious?",
      image: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTdoZnQwd3dxMGdjZnRwNnhiam82eG14dmxqaHR2bG44d3o5YzR6ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aZ4sQUpybai5y/200.webp",
      positive: "Fine, yes",
      negative: "I said no!!"
    },
    {
      id: 3,
      title: "I'm literally going to cry...",
      image: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTdoZnQwd3dxMGdjZnRwNnhiam82eG14dmxqaHR2bG44d3o5YzR6ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/y6lu312reRzVC46yFn/giphy.webp",
      positive: "Okay okay, yes!",
      negative: "I said no!!!"
    }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [isForced, setIsForced] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNo = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsForced(true);
    }
  };

  return (
    <div className="App h-screen w-screen bg-pink-200 flex items-center justify-center font-sans">
      <div className='min-w-sm max-w-md bg-pink-400 p-6 rounded-lg shadow-xl transition-all duration-500'>
        
        {/* SUCCESS STATE */}
        {isSuccess ? (
          <div className='text-center'>
            <p className='font-extrabold text-3xl text-pink-100 mb-6'>YAY! 💖</p>
            <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="success" className='w-full rounded-lg' />
          </div>
        ) : isForced ? (
          /* FORCED STATE */
          <div className='flex flex-col items-center justify-center py-8 px-4'>
            <p className='text-center font-bold text-2xl text-pink-900 mb-8 uppercase tracking-tight'>
              You left me no choice 😭
            </p>
            <img 
              src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGNoamppcjlodGE5MXZhcm5vN201emxndjRkd2M5YW93cXJqZnNqZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/4q1TbcSqPKHStA4ZUh/200.webp" 
              alt="meme" 
              className='rounded-lg mb-6 m-auto w-70' 
            />
            <button 
              onClick={() => setIsSuccess(true)} 
              className='w-full bg-green-500 text-white font-black text-xl py-10 rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all uppercase whitespace-pre-line leading-tight'
            >
              YES MY LOVE{"\n"}I'LL BE YOUR VALENTINE 💕
            </button>
          </div>
        ) : (
          /* DYNAMIC ASK STATE */
          <>
            <p className='font-extrabold text-2xl text-pink-100 text-center mb-6'>{steps[currentStep].title}</p>
            <img 
              src={steps[currentStep].image} 
              alt="meme" 
              className='rounded-lg mb-6 m-auto w-70' 
            />
            
            <div className='grid grid-cols-2 gap-4 font-extrabold text-lg text-gray-100 text-center'>
              <button 
                onClick={() => setIsSuccess(true)}
                className='h-12 rounded-lg bg-green-400 hover:bg-green-500 transition-all shadow-md active:scale-90'
              >
                {steps[currentStep].positive}
              </button>
              <button 
                onClick={handleNo}
                className='h-12 rounded-lg bg-red-400 hover:bg-red-500 transition-all shadow-md active:scale-90'
              >
                {steps[currentStep].negative}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
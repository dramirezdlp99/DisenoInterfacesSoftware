export default function Home() {
  return (
    <div className='flex items-center justify-center w-screen h-screen bg-indigo-200'>
      <main className='bg-white p-5 rounded-2xl shadow-xl w-80 h-auto'>
        <header className='flex justify-between items-center mb-4 text-xs text-gray-400'>
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </header>
        
        <h1 className='text-lg font-bold text-indigo-700 mb-4'>List Tailwind</h1>
        
        <section className='grid grid-cols-7 gap-1 mb-5 text-center'>
          <article><span className='text-xs text-black font-medium block mb-1'>s</span><span className='text-sm text-black'>24</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>m</span><span className='text-sm text-black'>25</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>t</span><span className='text-sm text-black'>26</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>w</span><span className='text-sm text-black'>27</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>t</span><span className='text-sm text-black'>28</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>f</span><span className='text-sm text-black'>29</span></article>
          <article><span className='text-xs text-black font-medium block mb-1'>s</span><span className='text-sm text-black'>30</span></article>
        </section>
        
        <section className='space-y-2'>
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-xs'>✓</i>
              <span className='text-gray-400 line-through text-sm'>take out the trash</span>
            </span>
            <time className='text-xs text-gray-500'>9:00 AM</time>
          </article>
          
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-xs'>✓</i>
              <span className='text-gray-400 line-through text-sm'>do homework</span>
            </span>
            <time className='text-xs text-gray-500'>12:00 PM</time>
          </article>
          
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-indigo-300 rounded-full'></i>
              <span className='text-gray-600 text-sm'>go to grocery store</span>
            </span>
            <time className='text-xs text-gray-500'>1:00 PM</time>
          </article>
          
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-indigo-300 rounded-full'></i>
              <span className='text-gray-600 text-sm'>run 5 kilometers</span>
            </span>
            <time className='text-xs text-gray-500'>4:20 PM</time>
          </article>
          
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-indigo-300 rounded-full'></i>
              <span className='text-gray-600 text-sm'>load the dishwasher</span>
            </span>
            <time className='text-xs text-gray-500'>9:00 PM</time>
          </article>
          
          <article className='flex items-center justify-between bg-indigo-50 p-2 rounded-lg'>
            <span className='flex items-center gap-2'>
              <i className='w-4 h-4 bg-indigo-300 rounded-full'></i>
              <span className='text-gray-600 text-sm'>Take out the trash</span>
            </span>
            <time className='text-xs text-gray-500'>9:00 AM</time>
          </article>
        </section>
      </main>
    </div>
  );
}
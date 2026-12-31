// Quotes mode. Lowercase letters and spaces only. Format: "author|text"
const QUOTES = `William Shakespeare|to be or not to be that is the question
William Shakespeare|brevity is the soul of wit
William Shakespeare|all the world is a stage and all the men and women merely players
William Shakespeare|what is in a name that which we call a rose by any other name would smell as sweet
Charles Dickens|it was the best of times it was the worst of times it was the age of wisdom it was the age of foolishness it was the epoch of belief
Jane Austen|it is a truth universally acknowledged that a single man in possession of a good fortune must be in want of a wife
Abraham Lincoln|four score and seven years ago our fathers brought forth on this continent a new nation conceived in liberty and dedicated to the proposition that all men are created equal
Franklin D Roosevelt|the only thing we have to fear is fear itself
John F Kennedy|ask not what your country can do for you ask what you can do for your country
John F Kennedy|we choose to go to the moon in this decade and do the other things not because they are easy but because they are hard
Neil Armstrong|that is one small step for a man one giant leap for mankind
Rene Descartes|i think therefore i am
Lao Tzu|a journey of a thousand miles begins with a single step
Isaac Newton|if i have seen further it is by standing on the shoulders of giants
Alexander Pope|to err is human to forgive divine
Alfred Tennyson|it is better to have loved and lost than never to have loved at all
Henry David Thoreau|the mass of men lead lives of quiet desperation
Ralph Waldo Emerson|a foolish consistency is the hobgoblin of little minds
Robert Frost|two roads diverged in a wood and i i took the one less traveled by and that has made all the difference
Leo Tolstoy|happy families are all alike every unhappy family is unhappy in its own way
Francis Bacon|knowledge is power
Alan Kay|the best way to predict the future is to invent it
Donald Knuth|premature optimization is the root of all evil
Linus Torvalds|talk is cheap show me the code
George Orwell|all animals are equal but some animals are more equal than others
0x20|slow hands that are sure will beat fast hands that guess
0x20|read the error before you change the code
0x20|one small fix is better than ten big plans
0x20|save your work and then break things
0x20|every expert once searched for the semicolon key
0x20|the bug is often in the line you trust the most
0x20|breathe out and let your fingers find the keys
0x20|a calm typist makes fewer mistakes
0x20|write it simply first and make it clever never
0x20|the space bar is the quietest hero
0x20|practice a little each day and let the days add up
0x20|name things so your future self can understand them
0x20|a test that fails is telling you something useful
0x20|commit small changes often so you can always find your way back
0x20|speed is what you get after you stop chasing it and start caring about each letter
0x20|when the code makes no sense at midnight it is usually time to sleep and look again in the morning
0x20|the keyboard does not care how fast you were yesterday it only knows the letter you press right now
0x20|good programs are not written in one sitting they are shaped slowly by someone who keeps coming back to make each part a little clearer
0x20|if you can explain your code to a friend without waving your hands then you probably understand it well enough to change it safely
0x20|nobody is born knowing how to type or how to program and both are learned the same way which is one patient try after another
0x20|a project feels small on the first day and endless in the middle but if you finish one feature at a time it quietly becomes something real
0x20|mistakes are not a sign that you are bad at this they are the record of you attempting something that you could not do before
0x20|look at the screen and not at your hands and trust that your fingers will remember the way even when you feel unsure about it
0x20|the fastest way through a hard problem is often to stop staring at it take a walk and let your mind arrange the pieces by itself
0x20|clean code is like a tidy desk since you do not notice it much until you work somewhere that does not have it
0x20|ship the plain version first because real people will show you what is missing far better than your guesses ever could
0x20|every line you delete is a line that can never break so be glad when a shorter answer replaces a longer one
0x20|the first draft only has to exist and the second one has to work and after that you can make it kind to whoever reads it next
0x20|keep your shoulders loose and your eyes a word ahead and the rhythm will arrive without being forced
0x20|learning to type well is mostly learning not to panic when one letter goes wrong
0x20|you do not have to be quick to be good you only have to keep going
0x20|a good question saves an hour of confident guessing
0x20|draw the problem on paper before you fight it on the screen
0x20|small steps taken daily travel a long way
0x20|rest is part of practice`.split("\n").map((line) => { const [author, text] = line.split("|"); return { author, text }; });

// Second batch. Format: "author|quote|quote"
`socrates|the unexamined life is not worth living
plato|the beginning is the most important part of the work
heraclitus|no man ever steps in the same river twice for it is not the same river and he is not the same man
cicero|gratitude is not only the greatest of virtues but the parent of all the others|while there is life there is hope
virgil|fortune favors the bold
marcus aurelius|waste no more time arguing about what a good man should be be one|it is not death that a man should fear but he should fear never beginning to live|the happiness of your life depends upon the quality of your thoughts|very little is needed to make a happy life|the best revenge is not to be like your enemy
seneca|we suffer more often in imagination than in reality|it is not that we have a short time to live but that we waste a lot of it|life is long if you know how to use it|difficulties strengthen the mind as labor does the body|no man is more unhappy than he who never faces adversity
epictetus|no man is free who is not master of himself|first say to yourself what you would be and then do what you have to do|wealth consists not in having great possessions but in having few wants
lao tzu|knowing others is wisdom knowing yourself is enlightenment|he who knows that enough is enough will always have enough|nature does not hurry yet everything is accomplished
confucius|it does not matter how slowly you go as long as you do not stop|everything has beauty but not everyone sees it|real knowledge is to know the extent of your ignorance
bhagavad gita|you have a right to perform your duty but you are not entitled to the fruits of your actions
swami vivekananda|arise awake and stop not till the goal is reached
rabindranath tagore|let me not pray to be sheltered from dangers but to be fearless in facing them|faith is the bird that feels the light and sings when the dawn is still dark|clouds come floating into my life no longer to carry rain or usher storm but to add color to my sunset sky
khalil gibran|your pain is the breaking of the shell that encloses your understanding|the deeper that sorrow carves into your being the more joy you can contain
william shakespeare|to thine own self be true|there is nothing either good or bad but thinking makes it so|we know what we are but know not what we may be|love all trust a few do wrong to none|cowards die many times before their deaths the valiant never taste of death but once|some are born great some achieve greatness and some have greatness thrust upon them|what is done cannot be undone|there is no darkness but ignorance|all that glisters is not gold|the miserable have no other medicine but only hope|we are such stuff as dreams are made on and our little life is rounded with a sleep|the course of true love never did run smooth|love looks not with the eyes but with the mind|love is not love which alters when it alteration finds
emily dickinson|hope is the thing with feathers that perches in the soul|i dwell in possibility|forever is composed of nows|that it will never come again is what makes life so sweet|to live is so startling it leaves little time for anything else|the truth must dazzle gradually or every man be blind|the heart wants what it wants or else it does not care
walt whitman|do i contradict myself very well then i contradict myself i am large i contain multitudes
john keats|a thing of beauty is a joy forever
william blake|to see a world in a grain of sand and a heaven in a wild flower|hold infinity in the palm of your hand and eternity in an hour
william wordsworth|the child is father of the man|i wandered lonely as a cloud
william ernest henley|i am the master of my fate i am the captain of my soul|out of the night that covers me black as the pit from pole to pole i thank whatever gods may be for my unconquerable soul
robert frost|the best way out is always through|nothing gold can stay|the woods are lovely dark and deep but i have promises to keep and miles to go before i sleep
john donne|no man is an island entire of itself every man is a piece of the continent
charles dickens|no one is useless in this world who lightens the burden of another|there is nothing in the world so irresistibly contagious as laughter and good humor|the pain of parting is nothing to the joy of meeting again|the sun himself is weak when he first rises and gathers strength and courage as the day gets on
jane austen|there is no charm equal to tenderness of heart
charlotte bronte|i am no bird and no net ensnares me i am a free human being with an independent will
emily bronte|whatever our souls are made of his and mine are the same
louisa may alcott|i am not afraid of storms for i am learning how to sail my ship
lewis carroll|it is no use going back to yesterday because i was a different person then
j m barrie|to die will be an awfully big adventure
robert louis stevenson|to be what we are and to become what we are capable of becoming is the only end of life|to travel hopefully is a better thing than to arrive
leo tolstoy|everyone thinks of changing the world but no one thinks of changing himself|the two most powerful warriors are patience and time
fyodor dostoevsky|to live without hope is to cease to live|the mystery of human existence lies not in just staying alive but in finding something to live for|pain and suffering are always inevitable for a large intelligence and a deep heart
victor hugo|even the darkest night will end and the sun will rise|the supreme happiness of life is the conviction that we are loved
antoine de saint exupery|it is only with the heart that one can see rightly what is essential is invisible to the eye|you become responsible forever for what you have tamed|love does not consist in gazing at each other but in looking outward together in the same direction
albert camus|in the midst of winter i found there was within me an invincible summer
ernest hemingway|the world breaks everyone and afterward many are strong at the broken places
mark twain|courage is resistance to fear mastery of fear not absence of fear|grief can take care of itself but to get the full value of a joy you must have somebody to divide it with
oscar wilde|we are all in the gutter but some of us are looking at the stars|to live is the rarest thing in the world most people exist that is all|experience is simply the name we give our mistakes|life is too important to be taken seriously
ian maclaren|be kind for everyone you meet is fighting a hard battle
friedrich nietzsche|he who has a why to live can bear almost any how|that which does not kill us makes us stronger|without music life would be a mistake|you must have chaos within you to give birth to a dancing star
soren kierkegaard|life can only be understood backwards but it must be lived forwards|anxiety is the dizziness of freedom|the most common form of despair is not being who you are
blaise pascal|the heart has its reasons which reason knows nothing of
henry david thoreau|not until we are lost do we begin to understand ourselves|it is not what you look at that matters it is what you see|the language of friendship is not words but meanings
ralph waldo emerson|nothing great was ever achieved without enthusiasm|the only way to have a friend is to be one|a friend may well be reckoned the masterpiece of nature|it is one of the blessings of old friends that you can afford to be stupid with them
frederick douglass|it is easier to build strong children than to repair broken men
martin luther king jr|darkness cannot drive out darkness only light can do that hate cannot drive out hate only love can do that|the arc of the moral universe is long but it bends toward justice|we must accept finite disappointment but never lose infinite hope
anne frank|how wonderful it is that nobody need wait a single moment before starting to improve the world|despite everything i still believe that people are really good at heart
albert einstein|imagination is more important than knowledge|the important thing is not to stop questioning
helen keller|the best and most beautiful things in the world cannot be seen or even touched they must be felt with the heart|although the world is full of suffering it is full also of the overcoming of it|alone we can do so little together we can do so much
persian proverb|this too shall pass
japanese proverb|fall seven times stand up eight
chinese proverb|the best time to plant a tree was twenty years ago the second best time is now|the man who moves a mountain begins by carrying away small stones
english proverb|a smooth sea never made a skilled sailor|after a storm comes a calm|time is a great healer|practice makes perfect|actions speak louder than words|where there is a will there is a way
african proverb|if you want to go fast go alone if you want to go far go together
greek proverb|a heart that loves is always young
aristotle|a friend is one soul in two bodies
the book of sirach|a faithful friend is a strong defence
francis bacon|hope is a good breakfast but it is a bad supper
thomas fuller|the darkest hour is just before the dawn
alexander pope|hope springs eternal in the human breast
percy bysshe shelley|if winter comes can spring be far behind|we look before and after and pine for what is not
robert browning|the best is yet to be the last of life for which the first was made
w b yeats|i have spread my dreams under your feet tread softly because you tread on my dreams
theodore roosevelt|the credit belongs to the man who is actually in the arena|do what you can with what you have where you are
nelson mandela|i learned that courage was not the absence of fear but the triumph over it
the book of joshua|be strong and of a good courage
ovid|fortune and love favor the brave
john bunyan|he that is down needs fear no fall
alfred lord tennyson|to strive to seek to find and not to yield
winston churchill|never give in never never never never in nothing great or small
maya angelou|you may encounter many defeats but you must not be defeated
thomas paine|the harder the conflict the more glorious the triumph
rainer maria rilke|love consists in this that two solitudes protect and touch and greet each other
george sand|there is only one happiness in life to love and be loved
edgar allan poe|we loved with a love that was more than love
queen elizabeth ii|grief is the price we pay for love
henry wadsworth longfellow|there is no grief like the grief that does not speak|into each life some rain must fall|life is real life is earnest and the grave is not its goal|lives of great men all remind us we can make our lives sublime
george henry lewes|the only cure for grief is action
benjamin disraeli|the secret of success is constancy of purpose
walter elliot|perseverance is not a long race it is many short races one after the other
samuel johnson|great works are performed not by strength but by perseverance
aesop|slow and steady wins the race
thomas edison|genius is one percent inspiration and ninety nine percent perspiration
benjamin franklin|lost time is never found again|dost thou love life then do not squander time for that is the stuff life is made of|well done is better than well said
theophrastus|time is the most valuable thing a man can spend
elbert hubbard|do not take life too seriously you will never get out of it alive
michel de montaigne|he who fears he will suffer already suffers what he fears|the greatest thing in the world is to know how to belong to oneself
andre gide|it is better to be hated for what you are than to be loved for what you are not
carl jung|who looks outside dreams who looks inside awakes
kurt vonnegut|we are what we pretend to be so we must be careful about what we pretend to be
max ehrmann|go placidly amid the noise and haste and remember what peace there may be in silence|you are a child of the universe no less than the trees and the stars you have a right to be here|beyond a wholesome discipline be gentle with yourself|with all its sham drudgery and broken dreams it is still a beautiful world
0x20|the first hour with a new idea is exciting and the tenth is dull but the tenth hour is where the idea turns into something you can use
0x20|you will not remember every key you pressed today but your fingers keep a quiet record and tomorrow they will thank you for it
0x20|when you are stuck try explaining the problem out loud because the answer often hides in the sentence you find hardest to finish
0x20|being a beginner is uncomfortable but it is also the only time when every single week can make you visibly better than the last one
0x20|do not compare your first project with the finished work of someone who has spent ten years making the same mistakes you are making now
0x20|a good habit is not built by one heroic evening of effort but by showing up on the ordinary days when nobody is watching you at all
0x20|read your own code a week later and be honest about what confused you since that is the best lesson in clear writing you will ever get
0x20|the machine does exactly what you told it to do which is wonderful on good days and deeply humbling on all of the other days
0x20|slow down on the words that trip you up and type them correctly a few times because speed built on errors falls apart very quickly
0x20|there is a small joy in watching something you made work for the first time and it is worth every confusing error that came before it
0x20|finishing a small thing teaches more than planning a large one because only the finished thing can show you where you were wrong
0x20|ask for help after you have tried honestly and bring what you tried with you so that the other person can see how you think`.split("\n").forEach((line) => {
  const [author, ...texts] = line.trim().split("|");
  texts.forEach((text) => { if (!QUOTES.some((q) => q.text === text)) QUOTES.push({ author, text }); });
});

const QUOTE_LENGTHS = { short: [0, 59], medium: [60, 114], long: [115, 999] };
let quoteLength = "medium";
let lastQuote = "";

function pickQuote(length) {
  const [min, max] = QUOTE_LENGTHS[length];
  const list = QUOTES.filter((q) => q.text.length >= min && q.text.length <= max && q.text !== lastQuote);
  const q = list[Math.floor(Math.random() * list.length)];
  lastQuote = q.text;
  const words = q.text.split(" ");
  words.author = q.author; // stays with the words, so previous/next keeps the right author
  return words;
}

function quoteRecords() {
  return (CLOUD ? cloudRecords : readArray(RESULTS_KEY)).filter((r) =>
    r && (CLOUD || r.user === user) && r.mode === "quote" && QUOTE_LENGTHS[r.target] &&
    [r.wpm, r.rawWpm, r.accuracy, r.seconds, r.wordsTyped].every((n) => Number.isFinite(n)));
}

function quoteRows() {
  const all = quoteRecords();
  return Object.keys(QUOTE_LENGTHS).map((len) => {
    const list = all.filter((r) => r.target === len);
    if (!list.length) return "";
    const avg = list.reduce((t, r) => t + r.wpm, 0) / list.length;
    return "<span><b>" + Math.round(Math.max(...list.map((r) => r.wpm))) + "</b> " + len + " (avg " + Math.round(avg) + ", tests " + list.length + ")</span>";
  }).join("") || "<span>no quote tests yet</span>";
}

function markQuote() {
  const on = mode.type === "quote";
  if (on) quoteLength = mode.value;
  $("quote-btn").classList.toggle("active", on);
  $("qlens").hidden = !on;
  document.querySelectorAll("#qlens button").forEach((b) => b.classList.toggle("active", on && b.dataset.len === mode.value));
}

function initQuotes() {
  const start = (button, length) => {
    mode = { type: "quote", value: length };
    markMode();
    button.blur();
    newTest();
  };
  $("quote-btn").addEventListener("click", (e) => start(e.currentTarget, quoteLength));
  document.querySelectorAll("#qlens button").forEach((b) => b.addEventListener("click", () => start(b, b.dataset.len)));
}
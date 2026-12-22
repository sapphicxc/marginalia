/* Public-domain poems, independently authored reading notes, and optional personal reflections.
   Texts use historical public-domain versions; punctuation/lineation may differ across editions. */
const poems=[
{id:"sappho-atthis",title:"To Atthis (fragment)",author:"Sappho · trans. H. T. Wharton",theme:"Yearning",source:"https://www.gutenberg.org/ebooks/57390",text:"I loved thee once, Atthis, long ago.",meaning:"An entire love survives in a single line. The ancient poet addresses a woman by name; the past tense makes desire and loss inseparable. Because the rest of the poem is missing, its quiet incompleteness becomes part of the reading."},
{id:"sappho-midnight",title:"The moon has set (fragment)",author:"Attributed to Sappho · trans. H. T. Wharton",theme:"Yearning",source:"https://www.gutenberg.org/ebooks/57390",text:"The moon has set, and the Pleiades; it is midnight, the time is going by, and I sleep alone.",meaning:"The sky marks passing time while the speaker remains awake and alone. An enormous cosmic scene narrows down to a solitary body in bed. The ancient fragment is traditionally attributed to Sappho, though its authorship is uncertain."},
{id:'rossetti-song',title:'Song (When I am dead, my dearest)',author:'Christina Rossetti',theme:'Mortality',source:'https://www.gutenberg.org/ebooks/16950',text:`When I am dead, my dearest,
Sing no sad songs for me;
Plant thou no roses at my head,
Nor shady cypress tree:
Be the green grass above me
With showers and dewdrops wet;
And if thou wilt, remember,
And if thou wilt, forget.

I shall not see the shadows,
I shall not feel the rain;
I shall not hear the nightingale
Sing on, as if in pain:
And dreaming through the twilight
That doth not rise nor set,
Haply I may remember,
And haply may forget.`,meaning:'The speaker asks a beloved not to perform grief for her after death. The repeated invitation to remember or forget makes love feel like a gift rather than a debt; the quiet natural imagery contrasts with the uncertainty of what follows death.'},
{id:'dickinson-wild',title:'Wild Nights — Wild Nights!',author:'Emily Dickinson',theme:'Yearning',source:'https://www.gutenberg.org/ebooks/12242',text:`Wild nights! Wild nights!
Were I with thee,
Wild nights should be
Our luxury!

Futile the winds
To a heart in port,—
Done with the compass,
Done with the chart.

Rowing in Eden!
Ah! the sea!
Might I but moor
To-night in thee!`,meaning:'Desire becomes a voyage and the beloved becomes a harbour. Ordinarily a wild sea is dangerous, but here passion feels like home. The unnamed beloved leaves the poem open to a sapphic reading without fixing the speaker’s identity.'},
{id:'poe-dream',title:'A Dream Within a Dream',author:'Edgar Allan Poe',theme:'Existential',source:'https://www.poetryfoundation.org/poems/52829/a-dream-within-a-dream',text:`Take this kiss upon the brow!
And, in parting from you now,
Thus much let me avow—
You are not wrong, who deem
That my days have been a dream;
Yet if hope has flown away
In a night, or in a day,
In a vision, or in none,
Is it therefore the less gone?
All that we see or seem
Is but a dream within a dream.

I stand amid the roar
Of a surf-tormented shore,
And I hold within my hand
Grains of the golden sand—
How few! yet how they creep
Through my fingers to the deep,
While I weep—while I weep!
O God! can I not grasp
Them with a tighter clasp?
O God! can I not save
One from the pitiless wave?
Is all that we see or seem
But a dream within a dream?`,meaning:'A farewell becomes a question about reality itself. The sand slipping through the speaker’s fingers makes the loss of time, hope and control tangible. The final question refuses to settle whether the world is real or simply impossible to hold.'},
{id:'teasdale-rains',title:'There Will Come Soft Rains',author:'Sara Teasdale',theme:'Existential',source:'https://www.gutenberg.org/ebooks/591',text:`There will come soft rains and the smell of the ground,
And swallows circling with their shimmering sound;

And frogs in the pools singing at night,
And wild plum-trees in tremulous white;

Robins will wear their feathery fire
Whistling their whims on a low fence-wire;

And not one will know of the war, not one
Will care at last when it is done.

Not one would mind, neither bird nor tree
If mankind perished utterly;

And Spring herself, when she woke at dawn,
Would scarcely know that we were gone.`,meaning:'The lovely natural sounds make the eventual revelation more chilling. Human war matters desperately to us but not to spring or the birds. The poem can be read both as an anti-war warning and a reminder that the world is not centred on humanity.'},
{id:'rossetti-remember',title:'Remember',author:'Christina Rossetti',theme:'Grief',source:'https://www.gutenberg.org/ebooks/19188',text:`Remember me when I am gone away,
Gone far away into the silent land;
When you can no more hold me by the hand,
Nor I half turn to go yet turning stay.
Remember me when no more day by day
You tell me of our future that you planned:
Only remember me; you understand
It will be late to counsel then or pray.
Yet if you should forget me for a while
And afterwards remember, do not grieve:
For if the darkness and corruption leave
A vestige of the thoughts that once I had,
Better by far you should forget and smile
Than that you should remember and be sad.`,meaning:'The first eight lines ask to be remembered after death. The turn at “Yet” changes everything: the speaker would rather her beloved be happy than remain loyal to grief. The sonnet makes selfless love feel painfully concrete.'},
{id:'dickinson-hope',title:'Hope is the thing with feathers',author:'Emily Dickinson',theme:'Tenderness',source:'https://www.gutenberg.org/ebooks/12242',text:`Hope is the thing with feathers
That perches in the soul,
And sings the tune without the words,
And never stops at all,

And sweetest in the gale is heard;
And sore must be the storm
That could abash the little bird
That kept so many warm.

I've heard it in the chillest land,
And on the strangest sea;
Yet, never, in extremity,
It asked a crumb of me.`,meaning:'Hope is imagined as a tiny bird that sings even when language fails. It is most audible in the storm, precisely when it seems least reasonable. The last lines suggest its generosity: it gives without asking payment.'},
{id:'blake-rose',title:'The Sick Rose',author:'William Blake',theme:'Uncanny',source:'https://www.gutenberg.org/ebooks/1934',text:`O Rose, thou art sick!
The invisible worm,
That flies in the night,
In the howling storm,

Has found out thy bed
Of crimson joy:
And his dark secret love
Does thy life destroy.`,meaning:'Something hidden destroys a beautiful living thing from within. The rose and worm invite many readings: secrecy, destructive desire, illness, or a love distorted by power. Blake never identifies the threat, which is part of its unsettling force.'},
{id:'shelley-ozymandias',title:'Ozymandias',author:'Percy Bysshe Shelley',theme:'Resistance',source:'https://www.gutenberg.org/ebooks/4797',text:`I met a traveller from an antique land
Who said: Two vast and trunkless legs of stone
Stand in the desert. Near them, on the sand,
Half sunk, a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them and the heart that fed:
And on the pedestal these words appear:
“My name is Ozymandias, king of kings:
Look on my works, ye Mighty, and despair!”
Nothing beside remains. Round the decay
Of that colossal wreck, boundless and bare
The lone and level sands stretch far away.`,meaning:'A ruler commands the world to admire his greatness, but his empire has vanished. The irony is almost comic and also terrifying: time dismantles political power, while art preserves its arrogance. The empty landscape rebukes the monument.'},
{id:'rossetti-echo',title:'Echo',author:'Christina Rossetti',theme:'Yearning',source:'https://www.gutenberg.org/ebooks/19188',text:`Come to me in the silence of the night;
Come in the speaking silence of a dream;
Come with soft rounded cheeks and eyes as bright
As sunlight on a stream;
Come back in tears,
O memory, hope, love of finished years.

O dream how sweet, too sweet, too bitter sweet,
Whose wakening should have been in Paradise,
Where souls brimfull of love abide and meet;
Where thirsting longing eyes
Watch the slow door
That opening, letting in, lets out no more.

Yet come to me in dreams, that I may live
My very life again though cold in death:
Come back to me in dreams, that I may give
Pulse for pulse, breath for breath:
Speak low, lean low,
As long ago, my love, how long ago.`,meaning:'A lost beloved can return only in dreams. The paradox of speaking silence captures how memory feels vividly alive without being physically present. The last repeated phrase makes longing almost audible.'},
{id:'blake-london',title:'London',author:'William Blake',theme:'Resistance',source:'https://www.gutenberg.org/ebooks/1934',text:`I wander thro' each charter'd street,
Near where the charter'd Thames does flow,
And mark in every face I meet
Marks of weakness, marks of woe.

In every cry of every Man,
In every Infant's cry of fear,
In every voice, in every ban,
The mind-forg'd manacles I hear:

How the Chimney-sweeper's cry
Every blackning Church appalls,
And the hapless Soldier's sigh
Runs in blood down Palace walls.

But most thro' midnight streets I hear
How the youthful Harlot's curse
Blasts the new-born Infant's tear,
And blights with plagues the Marriage hearse.`,meaning:'Blake describes a city whose suffering is produced by institutions and social control. The invisible chains are learned, not simply physical. Palace, church and marriage are implicated in the violence that is usually ignored.'},
{id:'dickinson-funeral',title:'I felt a Funeral, in my Brain',author:'Emily Dickinson',theme:'Uncanny',source:'https://www.gutenberg.org/ebooks/12242',text:`I felt a funeral in my brain,
And mourners, to and fro,
Kept treading, treading, till it seemed
That sense was breaking through.

And when they all were seated,
A service, like a drum,
Kept beating, beating, till I thought
My mind was going numb.

And then I heard them lift a box,
And creak across my soul
With those same boots of lead, again,
Then space began to toll

As all the heavens were a bell,
And being but an ear,
And I and silence some strange race,
Wrecked, solitary, here.`,meaning:'A funeral unfolds entirely inside the speaker’s consciousness. Heavy repetitions make thinking feel exhausting and sound becomes overwhelming. The poem does not diagnose the speaker; it creates an experience of losing familiarity with one’s own mind. This is the shorter early published version.'},
{id:'rossetti-birthday',title:'A Birthday',author:'Christina Rossetti',theme:'Tenderness',source:'https://www.gutenberg.org/ebooks/19188',text:`My heart is like a singing bird
Whose nest is in a watered shoot;
My heart is like an apple-tree
Whose boughs are bent with thickset fruit;
My heart is like a rainbow shell
That paddles in a halcyon sea;
My heart is gladder than all these
Because my love is come to me.

Raise me a dais of silk and down;
Hang it with vair and purple dyes;
Carve it in doves and pomegranates,
And peacocks with a hundred eyes;
Work it in gold and silver grapes,
In leaves and silver fleurs-de-lys;
Because the birthday of my life
Is come, my love is come to me.`,meaning:'Joy feels so abundant that ordinary images are not enough. The first stanza uses living nature and the second imagines art and precious materials. Love is a new beginning, a second birth, and the beloved is not given a gender.'}
];
let verseIndex=day%poems.length,verseFilter='All',verseQuery='',verseReturn='verse';
function poemSaved(i){return (state.savedPoems||[]).includes(poems[i].id)}
function keepPoem(i){state.savedPoems??=[];let id=poems[i].id;state.savedPoems=poemSaved(i)?state.savedPoems.filter(x=>x!==id):[...state.savedPoems,id];persist();draw()}
function dailyPoem(){return day%poems.length}
function poemExcerpt(i){return poems[i].text.split('\n').slice(0,4).join('\n')}
function verseCard(i){let p=poems[i];return '<button class="verse-card" onclick="openPoem('+i+')"><small class=overline>'+esc(p.theme)+'</small><h3>'+esc(p.title)+'</h3><span>'+esc(p.author)+'</span><p>'+esc(poemExcerpt(i))+'</p><span class=verse-read>Read poem →</span></button>'}
function openPoem(i){if(!poems[i])return;verseIndex=i;verseReturn=page==='today'?'today':page==='notebook'?'notebook':'verse';page='poem';draw();window.scrollTo(0,0)}
function verseView(){main.innerHTML='<div class=page-heading><h1>The Verse</h1><p class=deck>Poetry to linger with.</p></div><section class=poetry-feature><small class=overline>Poem of the day</small><h2>'+esc(poems[dailyPoem()].title)+'</h2><p class=poem-excerpt>'+esc(poemExcerpt(dailyPoem()))+'</p><p class=attribution>— '+esc(poems[dailyPoem()].author)+'</p>'+btn('Read the poem →','openPoem('+dailyPoem()+')','primary')+'</section><div class=actions verse-filters>'+['All','Saved',...new Set(poems.map(x=>x.theme))].map(k=>'<button class="mood '+(verseFilter===k?'selected':'')+'" data-theme="'+esc(k)+'" onclick="verseFilter=this.dataset.theme;verseView()">'+esc(k)+'</button>').join('')+'</div><input type=search id=verseSearch placeholder="Find a poem or poet…" aria-label="Find a poem or poet" value="'+esc(verseQuery)+'"><div id=verseList class=verse-grid></div>';$('#verseSearch').oninput=e=>{verseQuery=e.target.value;verseList()};verseList()}
function verseList(){const hits=poems.map((p,i)=>i).filter(i=>(verseFilter==='All'||(verseFilter==='Saved'?poemSaved(i):poems[i].theme===verseFilter))&&norm([poems[i].title,poems[i].author,poems[i].theme,poems[i].text].join(' ')).includes(norm(verseQuery)));$('#verseList').innerHTML=hits.length?hits.map(verseCard).join(''):'<p class=muted>No poems match yet.</p>'}
function poemDetail(){let p=poems[verseIndex];main.innerHTML='<article class="article poem-article"><div class=line>'+btn('← Back',"go('"+verseReturn+"')",'quiet')+heart(poemSaved(verseIndex),'keepPoem('+verseIndex+')')+'</div><div class=poem-title><small class=overline>'+esc(p.theme)+'</small><h1>'+esc(p.title)+'</h1><p class=attribution>'+esc(p.author)+'</p></div><div class=poem-text>'+esc(p.text)+'</div><div class=poem-note><details><summary>What does it mean?</summary><p>'+esc(p.meaning)+'</p><small>One possible reading · Marginalia editorial note</small></details><a class=source-link href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Find the source / edition ↗</a></div><div class=actions>'+btn('Explore with local AI','poemQuestion('+verseIndex+')','quiet')+btn('Another poem →','nextPoem()','quiet')+'</div><label for=poemReflection>Your reflection</label><textarea id=poemReflection rows=4 placeholder="A line, a feeling, a thought…">'+esc(state.poemNotes?.[p.id]||'')+'</textarea><div class=actions>'+btn('Keep reflection','savePoemReflection()','primary')+'</div></article>'}
function savePoemReflection(){state.poemNotes??={};let p=poems[verseIndex];let text=$('#poemReflection').value.trim();if(text)state.poemNotes[p.id]=text;else delete state.poemNotes[p.id];persist();notice('Reflection saved')}
function nextPoem(){verseIndex=(verseIndex+1)%poems.length;poemDetail();window.scrollTo(0,0)}
function poemQuestion(i){let p=poems[i];openLibrarian('lore','Help me interpret '+p.title+' by '+p.author,[{title:p.title+' — '+p.author,text:p.text,source:'Public-domain poem',url:p.source},{title:'One reading',text:p.meaning,source:'Marginalia editorial note',url:''}])}
function savedVerse(){let kept=poems.map((p,i)=>i).filter(i=>poemSaved(i)||state.poemNotes?.[poems[i].id]);return '<section class=editorial-section><div class=line><h2>Poems & reflections</h2>'+btn('The Verse →',"go('verse')",'quiet')+'</div>'+(kept.length?'<div class=verse-grid>'+kept.map(i=>verseCard(i)).join('')+'</div>':'<p class=muted>Keep a poem or write a reflection to return to it here.</p>')+'</section>'}

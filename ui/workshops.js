// Every exercise here is ungraded and ephemeral. Only the original question
// pane writes attempts. No learner input goes into markup or outbound URLs.
const workshops = (() => {
  const make=(tag,text='',cls='')=>{
    const el=document.createElement(tag);
    el.textContent=text;
    el.className=cls;
    return el;
  };
  const button=(text,click,cls='')=>{
    const b=make('button',text,cls); b.type='button'; b.onclick=click; return b;
  };
  const routes=new Map(),previousRoutes=new Map(),lastSeen=new Map();
  // Retain the preceding renderer for saved activities. It stays outside
  // the current lesson count and must be looked up by the same lesson id.
  const previous=id=>companionLessons.get(id)||previousRoutes.get(id)?create(id,'previous'):null;
  function add(ids,model,title,run){
    for(const id of ids) {
      if(routes.has(id)) throw Error('Duplicate model '+id);
      routes.set(id,{model,title,run});
    }
  }
  // The topic catalog still owns the home menu. A sibling example on the same
  // card must not inherit the simulation or a different grade's activity.
  add(['geography.r848.010'],'terrain','越过山脊看通视',terrainLab);
  add(['geography.contour-slope'],'terrain','同样爬高，哪段坡更陡',terrainLab);
  add(['science.moon-shapes-and-lunar-dates','science.moon-phase-viewing-geometry',
    'science.moon-visible-shape-by-date','science.month-phase-log-sequence',
    'science.lunar-calendar-and-phase-cycle','geography.r848.004'],'moon','月相观察窗',moonLab);
  add(['history.r847.001'],'layers','地层里的后来者',layersLab);

  for(const bank of [projectLabs,itLabs,atlasLabs,artLabs,historyLabs,particleLabs,earthLabs,forcesLabs,matterLabs,sourceLabs,atlasPlusLabs,organismLabs,forumLabs,fieldLabs,physicsPlusLabs,cellPlusLabs,geoNewLabs,mathPlusLabs,geometryLabs,englishPlusLabs,deepLabs,opticLabs,chemPlusLabs,historyPlusLabs,earthMoreLabs,artsPlusLabs,sportPlusLabs,laborPlusLabs,primaryMoreLabs,itPlusLabs,sportMoreLabs,mechanicsLabs,expandLabs,artsMoreLabs,algebraLabs,timetableLabs,learnLabs,geoPlusLabs,numbersLabs,englishMoreLabs,practiceMoreLabs,physics861Labs,maths861Labs,humanLabs,topics861Labs,itExtra861Labs,physical862Labs,geometry862Labs,plantsLabs,chem862Labs,labs862,chemistry863Labs,maths863Labs,reading863Labs,discovery863Labs,labs863,biology864Labs,maths864Labs,reading864Labs,labs864,history865Labs,maths865Labs,reading865Labs,labs865,civics866Labs,maths866Labs,reading866Labs,labs866,human867Labs,maths867Labs,reading867Labs,labs867,other868Labs,maths868Labs,reading868Labs,labs868,atlas869Labs,maths869Labs,reading869Labs,labs869,history870Labs,maths870Labs,reading870Labs,labs870,lab871Labs,maths871Labs,reading871Labs,labs871,civics872Labs,atlas872Labs,reading872Labs,labs872,history873Labs,biology873Labs,reading873Labs,labs873,chemistry874Labs,science874Labs,practice874Labs,labs874,history875Labs,biology875Labs,civics875Labs,labs875,physics876Labs,science876Labs,civics876Labs,labs876,geography877Labs,chemistry877Labs,labs877,physics878Labs,biology878Labs,cases878Labs,labs878,math879Labs,chemistry879Labs,labs879,science880Labs,english880Labs,labs880,geography881Labs,variants881Labs,labs881,digital882Labs,storyboard882Labs,labs882,geography883Labs,physics883Labs,models883Labs,labs883,biology884Labs,chemistry884Labs,studio884Labs,labs884,history885Labs,world885Labs,science885Labs,remaining885Labs,timetable885Labs,labs885,civics886Labs,art886Labs,reading886Labs,lessons886Labs,labs886,civicMore887Labs,reading887Labs,lessons887Labs,labs887,civicMore888Labs,reading888Labs,pages888Labs,labs888,nature889Labs,math889Labs,labs889,human890Labs,math890Labs,labs890,stats891Labs,quantity891Labs,labs891,lingua892Labs,inquiry892Labs,focus892Labs,labs892,evidence893Labs,mechanism893Labs,labs893,passage894Labs,explorer894Labs,recordLabs894,labs894,narrative895Labs,field895Labs,recordLabs895,labs895,source896Labs,horizon896Labs,recordLabs896,labs896,scenes897Labs,spectrum897Labs,recordLabs897,labs897,contrast898Labs,kinetic898Labs,recordLabs898,labs898,meaning899Labs,motion899Labs,labs899,dialogue900Labs,wave900Labs,solids900Labs,labs900,evidencePlus901Labs,force901Labs,land901Labs,labs901]){
    for(const [id,{model,title,run}] of Object.entries(bank)){
      if([cellPlusLabs,geometryLabs].includes(bank)&&Object.hasOwn(focus892Labs,id))continue;
      if(bank===wave900Labs&&Object.hasOwn(evidence881Labs,id))continue;
      if(lastSeen.has(id))previousRoutes.set(id,lastSeen.get(id));
      lastSeen.set(id,{model,title,run});
      if(bank===atlasPlusLabs && Object.hasOwn(atlas869Labs,id))continue;
      if(bank===atlas869Labs && !Object.hasOwn(atlasPlusLabs,id))throw Error('No earlier geography model '+id);
      if(bank===historyLabs && Object.hasOwn(history870Labs,id))continue;
      if(bank===history870Labs && historyLabs[id]?.model!=='history-timeline')throw Error('No earlier history timeline '+id);
      if([forcesLabs,organismLabs,matterLabs,fieldLabs,particleLabs].includes(bank) && Object.hasOwn(lab871Labs,id))continue;
      if(bank===lab871Labs && ![forcesLabs,organismLabs,matterLabs,fieldLabs,particleLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier science activity '+id);
      if(bank===forumLabs && Object.hasOwn(civics872Labs,id))continue;
      if(bank===civics872Labs && !Object.hasOwn(forumLabs,id))throw Error('No earlier civics activity '+id);
      if((bank===earthLabs||bank===sourceLabs) && Object.hasOwn(atlas872Labs,id))continue;
      if(bank===atlas872Labs && ![earthLabs,sourceLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier geography activity '+id);
      if((bank===sourceLabs||bank===projectLabs) && Object.hasOwn(history873Labs,id))continue;
      if(bank===history873Labs && ![sourceLabs,projectLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier history or practice activity '+id);
      if(bank===biology864Labs && Object.hasOwn(biology873Labs,id))continue;
      if(bank===biology873Labs && !Object.hasOwn(biology864Labs,id))throw Error('No earlier biology activity '+id);
      if(bank===chemistry863Labs && Object.hasOwn(chemistry874Labs,id))continue;
      if(bank===chemistry874Labs && !Object.hasOwn(chemistry863Labs,id))throw Error('No earlier chemistry activity '+id);
      if(bank===discovery863Labs && Object.hasOwn(science874Labs,id))continue;
      if(bank===science874Labs && !Object.hasOwn(discovery863Labs,id))throw Error('No earlier science activity '+id);
      if(bank===history865Labs && Object.hasOwn(history875Labs,id))continue;
      if(bank===history875Labs && !Object.hasOwn(history865Labs,id))throw Error('No earlier history activity '+id);
      if(bank===biology864Labs && Object.hasOwn(biology875Labs,id))continue;
      if(bank===biology875Labs && (!Object.hasOwn(biology864Labs,id)||Object.hasOwn(biology873Labs,id)))throw Error('No eligible biology activity '+id);
      if(bank===civics866Labs && Object.hasOwn(civics875Labs,id))continue;
      if(bank===civics875Labs && !Object.hasOwn(civics866Labs,id))throw Error('No earlier civics activity '+id);
      if(bank===physics861Labs && Object.hasOwn(physics876Labs,id))continue;
      if(bank===physics876Labs && !Object.hasOwn(physics861Labs,id))throw Error('No earlier physics activity '+id);
      if(bank===discovery863Labs && Object.hasOwn(science876Labs,id))continue;
      if(bank===science876Labs && (!Object.hasOwn(discovery863Labs,id)||Object.hasOwn(science874Labs,id)))throw Error('No eligible science activity '+id);
      if(bank===civics866Labs && Object.hasOwn(civics876Labs,id))continue;
      if(bank===civics876Labs && (!Object.hasOwn(civics866Labs,id)||Object.hasOwn(civics875Labs,id)))throw Error('No eligible civics activity '+id);
      if(bank===geoPlusLabs && Object.hasOwn(geography877Labs,id))continue;
      if(bank===geography877Labs && !Object.hasOwn(geoPlusLabs,id))throw Error('No earlier geography activity '+id);
      if(bank===chem862Labs && Object.hasOwn(chemistry877Labs,id))continue;
      if(bank===chemistry877Labs && !Object.hasOwn(chem862Labs,id))throw Error('No earlier chemistry activity '+id);
      if(bank===physics861Labs && Object.hasOwn(physics878Labs,id))continue;
      if(bank===physics878Labs && (!Object.hasOwn(physics861Labs,id)||Object.hasOwn(physics876Labs,id)))throw Error('No eligible physics activity '+id);
      if(bank===biology864Labs && Object.hasOwn(biology878Labs,id))continue;
      if(bank===biology878Labs && (!Object.hasOwn(biology864Labs,id)||Object.hasOwn(biology873Labs,id)||Object.hasOwn(biology875Labs,id)))throw Error('No eligible biology activity '+id);
      if(bank===cases878Labs && !topicLabs.has(id))throw Error('No supporting case '+id);
      if(bank===geometry862Labs && Object.hasOwn(math879Labs,id))continue;
      if(bank===math879Labs && !Object.hasOwn(geometry862Labs,id))throw Error('No earlier geometry activity '+id);
      if(bank===chemistry863Labs && Object.hasOwn(chemistry879Labs,id))continue;
      if(bank===chemistry879Labs && (!Object.hasOwn(chemistry863Labs,id)||Object.hasOwn(chemistry874Labs,id)))throw Error('No eligible chemistry activity '+id);
      if(bank===discovery863Labs && Object.hasOwn(science880Labs,id))continue;
      if(bank===science880Labs && (!Object.hasOwn(discovery863Labs,id)||Object.hasOwn(science874Labs,id)||Object.hasOwn(science876Labs,id)))throw Error('No eligible science model '+id);
      if(bank===englishMoreLabs && Object.hasOwn(english880Labs,id))continue;
      if(bank===english880Labs && !Object.hasOwn(englishMoreLabs,id))throw Error('No earlier illustrated reading '+id);
      if([atlasPlusLabs,earthLabs,sourceLabs].includes(bank) && Object.hasOwn(geography881Labs,id))continue;
      if(bank===geography881Labs && (![atlasPlusLabs,earthLabs,sourceLabs].some(b=>Object.hasOwn(b,id))||[atlas869Labs,atlas872Labs,history873Labs].some(b=>Object.hasOwn(b,id))))throw Error('No eligible geography activity '+id);
      if([artLabs,humanLabs,discovery863Labs,history865Labs].includes(bank) && Object.hasOwn(variants881Labs,id))continue;
      if(bank===variants881Labs && !id.startsWith('english.') && ![artLabs,humanLabs,discovery863Labs,history865Labs].some(b=>Object.hasOwn(b,id)))throw Error('No original activity '+id);
      if(bank===itPlusLabs && Object.hasOwn(digital882Labs,id))continue;
      if(bank===digital882Labs && !Object.hasOwn(itPlusLabs,id))throw Error('No earlier computing activity '+id);
      if([reading866Labs,civics875Labs,itExtra861Labs].includes(bank) && Object.hasOwn(storyboard882Labs,id))continue;
      if(bank===storyboard882Labs && ![reading866Labs,civics875Labs,itExtra861Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier activity '+id);
      if(bank===geoPlusLabs && Object.hasOwn(geography883Labs,id))continue;
      if(bank===geography883Labs && !Object.hasOwn(geoPlusLabs,id))throw Error('No earlier geographic activity '+id);
      if([physics861Labs,physical862Labs,opticLabs,physicsPlusLabs].includes(bank)&&Object.hasOwn(physics883Labs,id))continue;
      if(bank===physics883Labs&&![physics861Labs,physical862Labs,opticLabs,physicsPlusLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier physics activity '+id);
      if([englishMoreLabs,englishPlusLabs,geometryLabs,labs873,mathPlusLabs,maths861Labs,maths863Labs,other868Labs,reading870Labs,reading871Labs,reading873Labs].includes(bank)&&Object.hasOwn(models883Labs,id))continue;
      if(bank===models883Labs&&![englishMoreLabs,englishPlusLabs,geometryLabs,labs873,mathPlusLabs,maths861Labs,maths863Labs,other868Labs,reading870Labs,reading871Labs,reading873Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier activity '+id);
      if(bank===studio884Labs&&Object.hasOwn(evidence879Labs,id))continue;
      if([biology864Labs,cellPlusLabs,other868Labs,humanLabs,plantsLabs].includes(bank)&&Object.hasOwn(biology884Labs,id))continue;
      if(bank===biology884Labs&&![biology864Labs,cellPlusLabs,other868Labs,humanLabs,plantsLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier biology activity '+id);
      if([chem862Labs,chemistry863Labs,other868Labs,lab871Labs,mechanicsLabs].includes(bank)&&Object.hasOwn(chemistry884Labs,id))continue;
      if(bank===chemistry884Labs&&![chem862Labs,chemistry863Labs,other868Labs,lab871Labs,mechanicsLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier chemistry activity '+id);
      if([expandLabs,itExtra861Labs,itPlusLabs,laborPlusLabs,labs866,labs867,labs868,labs870,labs872,labs874,labs875,labs878,learnLabs,practiceMoreLabs,primaryMoreLabs,topics861Labs].includes(bank)&&Object.hasOwn(studio884Labs,id))continue;
      if(bank===studio884Labs&&![expandLabs,itExtra861Labs,itPlusLabs,laborPlusLabs,labs866,labs867,labs868,labs870,labs872,labs874,labs875,labs878,learnLabs,practiceMoreLabs,primaryMoreLabs,topics861Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier studio activity '+id);
      if([history865Labs].includes(bank)&&Object.hasOwn(history885Labs,id))continue;
      if(bank===history885Labs&&![history865Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier history activity '+id);
      if([atlas869Labs,human867Labs,historyPlusLabs,geoPlusLabs,history870Labs,geoNewLabs,earthMoreLabs,cases878Labs,civics876Labs].includes(bank)&&Object.hasOwn(world885Labs,id))continue;
      if(bank===world885Labs&&![atlas869Labs,human867Labs,historyPlusLabs,geoPlusLabs,history870Labs,geoNewLabs,earthMoreLabs,cases878Labs,civics876Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier world activity '+id);
      if([other868Labs,labs863,discovery863Labs,labs864,labs862,labs882].includes(bank)&&Object.hasOwn(science885Labs,id))continue;
      if(bank===science885Labs&&![other868Labs,labs863,discovery863Labs,labs864,labs862,labs882].some(b=>Object.hasOwn(b,id)))throw Error('No earlier science activity '+id);
      if([history870Labs,human867Labs,numbersLabs,itPlusLabs,geoPlusLabs,historyPlusLabs,cellPlusLabs,plantsLabs].includes(bank)&&Object.hasOwn(remaining885Labs,id))continue;
      if(bank===remaining885Labs&&![history870Labs,human867Labs,numbersLabs,itPlusLabs,geoPlusLabs,historyPlusLabs,cellPlusLabs,plantsLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier remaining activity '+id);
      if(bank===timetableLabs&&Object.hasOwn(timetable885Labs,id))continue;
      if(bank===timetable885Labs&&!Object.hasOwn(timetableLabs,id))throw Error('No earlier timetable '+id);
      if([civics866Labs,civics875Labs].includes(bank)&&Object.hasOwn(civics886Labs,id))continue;
      if(bank===civics886Labs&&![civics866Labs,civics875Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier civics activity '+id);
      if([artsMoreLabs,artsPlusLabs,labs865,labs877].includes(bank)&&Object.hasOwn(art886Labs,id))continue;
      if(bank===art886Labs&&![artsMoreLabs,artsPlusLabs,labs865,labs877].some(b=>Object.hasOwn(b,id)))throw Error('No earlier art activity '+id);
      if([englishMoreLabs].includes(bank)&&Object.hasOwn(reading886Labs,id))continue;
      if(bank===reading886Labs&&![englishMoreLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier reading activity '+id);
      if([reading863Labs,reading864Labs].includes(bank)&&Object.hasOwn(lessons886Labs,id))continue;
      if(bank===lessons886Labs&&![reading863Labs,reading864Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier lessons activity '+id);
      if([civics866Labs].includes(bank)&&Object.hasOwn(civicMore887Labs,id))continue;
      if(bank===civicMore887Labs&&![civics866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier civicmore activity '+id);
      if([reading866Labs].includes(bank)&&Object.hasOwn(reading887Labs,id))continue;
      if(bank===reading887Labs&&![reading866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier reading activity '+id);
      if([reading865Labs,reading868Labs].includes(bank)&&Object.hasOwn(lessons887Labs,id))continue;
      if(bank===lessons887Labs&&![reading865Labs,reading868Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier lessons activity '+id);
      if([civics866Labs].includes(bank)&&Object.hasOwn(civicMore888Labs,id))continue;
      if(bank===civicMore888Labs&&![civics866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier civicmore activity '+id);
      if([reading867Labs].includes(bank)&&Object.hasOwn(reading888Labs,id))continue;
      if(bank===reading888Labs&&![reading867Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier reading activity '+id);
      if([reading869Labs,reading872Labs].includes(bank)&&Object.hasOwn(pages888Labs,id))continue;
      if(bank===pages888Labs&&![reading869Labs,reading872Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier pages activity '+id);
      if([physicsPlusLabs,chemPlusLabs,physics861Labs,chem862Labs,plantsLabs,chemistry863Labs,discovery863Labs,biology864Labs,other868Labs].includes(bank)&&Object.hasOwn(nature889Labs,id))continue;
      if(bank===nature889Labs&&![physicsPlusLabs,chemPlusLabs,physics861Labs,chem862Labs,plantsLabs,chemistry863Labs,discovery863Labs,biology864Labs,other868Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier nature activity '+id);
      if([maths867Labs,algebraLabs,maths866Labs,maths870Labs,maths871Labs,numbersLabs,maths863Labs,maths868Labs,maths865Labs].includes(bank)&&Object.hasOwn(math889Labs,id))continue;
      if(bank===math889Labs&&![maths867Labs,algebraLabs,maths866Labs,maths870Labs,maths871Labs,numbersLabs,maths863Labs,maths868Labs,maths865Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier math activity '+id);
      if([artsMoreLabs,civics866Labs,geoPlusLabs,history865Labs,itPlusLabs,laborPlusLabs,practiceMoreLabs,historyPlusLabs,labs868,sportMoreLabs,human867Labs,labs876,labs875].includes(bank)&&Object.hasOwn(human890Labs,id))continue;
      if(bank===human890Labs&&![artsMoreLabs,civics866Labs,geoPlusLabs,history865Labs,itPlusLabs,laborPlusLabs,practiceMoreLabs,historyPlusLabs,labs868,sportMoreLabs,human867Labs,labs876,labs875].some(b=>Object.hasOwn(b,id)))throw Error('No earlier human activity '+id);
      if([algebraLabs,maths866Labs,maths870Labs,numbersLabs,maths871Labs,maths868Labs].includes(bank)&&Object.hasOwn(math890Labs,id))continue;
      if(bank===math890Labs&&![algebraLabs,maths866Labs,maths870Labs,numbersLabs,maths871Labs,maths868Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier math activity '+id);
      if([geometry862Labs,maths861Labs,maths863Labs,maths864Labs,maths868Labs,maths869Labs,maths870Labs,maths865Labs,maths866Labs].includes(bank)&&Object.hasOwn(stats891Labs,id))continue;
      if(bank===stats891Labs&&![geometry862Labs,maths861Labs,maths863Labs,maths864Labs,maths868Labs,maths869Labs,maths870Labs,maths865Labs,maths866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier stats activity '+id);
      if([maths870Labs,maths871Labs,maths866Labs,algebraLabs,maths867Labs,numbersLabs,maths868Labs].includes(bank)&&Object.hasOwn(quantity891Labs,id))continue;
      if(bank===quantity891Labs&&![maths870Labs,maths871Labs,maths866Labs,algebraLabs,maths867Labs,numbersLabs,maths868Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier quantity activity '+id);
      if([reading863Labs,reading864Labs].includes(bank)&&Object.hasOwn(lingua892Labs,id))continue;
      if(bank===lingua892Labs&&![reading863Labs,reading864Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier lingua activity '+id);
      if([discovery863Labs,labs882,cellPlusLabs,plantsLabs,humanLabs,physics861Labs,physicsPlusLabs,other868Labs,chem862Labs].includes(bank)&&Object.hasOwn(inquiry892Labs,id))continue;
      if(bank===inquiry892Labs&&![discovery863Labs,labs882,cellPlusLabs,plantsLabs,humanLabs,physics861Labs,physicsPlusLabs,other868Labs,chem862Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier inquiry activity '+id);
      if([studio884Labs,labs885,civicMore887Labs].includes(bank)&&Object.hasOwn(focus892Labs,id))continue;
      if(bank===focus892Labs&&![cellPlusLabs,geometryLabs,studio884Labs,labs885,civicMore887Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier focus activity '+id);
      if([reading865Labs,reading866Labs].includes(bank)&&Object.hasOwn(evidence893Labs,id))continue;
      if(bank===evidence893Labs&&![reading865Labs,reading866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier evidence activity '+id);
      if([physics861Labs,other868Labs,discovery863Labs,physical862Labs,labs882,science876Labs,labs864,labs879,science874Labs,physicsPlusLabs,plantsLabs,cellPlusLabs,biology864Labs,chemPlusLabs,chemistry863Labs].includes(bank)&&Object.hasOwn(mechanism893Labs,id))continue;
      if(bank===mechanism893Labs&&![physics861Labs,other868Labs,discovery863Labs,physical862Labs,labs882,science876Labs,labs864,labs879,science874Labs,physicsPlusLabs,plantsLabs,cellPlusLabs,biology864Labs,chemPlusLabs,chemistry863Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier mechanism activity '+id);
      if([reading865Labs].includes(bank)&&Object.hasOwn(passage894Labs,id))continue;
      if(bank===passage894Labs&&![reading865Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier passage activity '+id);
      if([physics861Labs,discovery863Labs,labs863,science880Labs,science876Labs,other868Labs,labs864,physicsPlusLabs,labs882,labs879,science874Labs,humanLabs,cellPlusLabs].includes(bank)&&Object.hasOwn(explorer894Labs,id))continue;
      if(bank===explorer894Labs&&![physics861Labs,discovery863Labs,labs863,science880Labs,science876Labs,other868Labs,labs864,physicsPlusLabs,labs882,labs879,science874Labs,humanLabs,cellPlusLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier explorer activity '+id);
      if([reading864Labs].includes(bank)&&Object.hasOwn(narrative895Labs,id))continue;
      if(bank===narrative895Labs&&![reading864Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier narrative activity '+id);
      if([physics861Labs,discovery863Labs,chem862Labs,physicsPlusLabs,humanLabs].includes(bank)&&Object.hasOwn(field895Labs,id))continue;
      if(bank===field895Labs&&![physics861Labs,discovery863Labs,chem862Labs,physicsPlusLabs,humanLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier field activity '+id);
      if([reading863Labs].includes(bank)&&Object.hasOwn(source896Labs,id))continue;
      if(bank===source896Labs&&![reading863Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier source activity '+id);
      if([biology864Labs,biology878Labs,physical862Labs,physics861Labs,chemistry879Labs].includes(bank)&&Object.hasOwn(horizon896Labs,id))continue;
      if(bank===horizon896Labs&&![biology864Labs,biology878Labs,physical862Labs,physics861Labs,chemistry879Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier horizon activity '+id);
      if([reading865Labs,reading863Labs,reading864Labs].includes(bank)&&Object.hasOwn(scenes897Labs,id))continue;
      if(bank===scenes897Labs&&![reading865Labs,reading863Labs,reading864Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier scenes activity '+id);
      if([physics861Labs,discovery863Labs,humanLabs,plantsLabs,chem862Labs,chemistry863Labs].includes(bank)&&Object.hasOwn(spectrum897Labs,id))continue;
      if(bank===spectrum897Labs&&![physics861Labs,discovery863Labs,humanLabs,plantsLabs,chem862Labs,chemistry863Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier spectrum activity '+id);
      if([reading865Labs,reading866Labs].includes(bank)&&Object.hasOwn(contrast898Labs,id))continue;
      if(bank===contrast898Labs&&![reading865Labs,reading866Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier contrast activity '+id);
      if([physical862Labs,other868Labs,discovery863Labs,labs863,physics861Labs,cellPlusLabs,chemPlusLabs,chemistry863Labs].includes(bank)&&Object.hasOwn(kinetic898Labs,id))continue;
      if(bank===kinetic898Labs&&![physical862Labs,other868Labs,discovery863Labs,labs863,physics861Labs,cellPlusLabs,chemPlusLabs,chemistry863Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier kinetic activity '+id);
      if([reading867Labs].includes(bank)&&Object.hasOwn(meaning899Labs,id))continue;
      if(bank===meaning899Labs&&![reading867Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier meaning activity '+id);
      if([physical862Labs,other868Labs,discovery863Labs,physics861Labs,lab871Labs,chemPlusLabs,chem862Labs,plantsLabs,humanLabs].includes(bank)&&Object.hasOwn(motion899Labs,id))continue;
      if(bank===motion899Labs&&![physical862Labs,other868Labs,discovery863Labs,physics861Labs,lab871Labs,chemPlusLabs,chem862Labs,plantsLabs,humanLabs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier motion activity '+id);
      if(bank===maths861Labs&&Object.hasOwn(solids900Labs,id))continue;
      if(bank===solids900Labs&&!Object.hasOwn(maths861Labs,id))throw Error('No earlier geometry activity '+id);
      if([reading867Labs,reading868Labs].includes(bank)&&Object.hasOwn(dialogue900Labs,id))continue;
      if(bank===dialogue900Labs&&![reading867Labs,reading868Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier dialogue activity '+id);
      if([physics876Labs,physics878Labs,science880Labs,labs879,labs882,opticLabs,science876Labs,labs864,evidence881Labs,mechanicsLabs,lab871Labs,labs862,labs863].includes(bank)&&Object.hasOwn(wave900Labs,id))continue;
      if(bank===wave900Labs&&![physics876Labs,physics878Labs,science880Labs,labs879,labs882,opticLabs,science876Labs,labs864,evidence881Labs,mechanicsLabs,lab871Labs,labs862,labs863].some(b=>Object.hasOwn(b,id)))throw Error('No earlier wave activity '+id);
      if([geoPlusLabs,geography883Labs].includes(bank)&&Object.hasOwn(land901Labs,id))continue;
      if(bank===land901Labs&&![geoPlusLabs,geography883Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier geography model '+id);
      if([reading868Labs,reading869Labs,reading870Labs].includes(bank)&&Object.hasOwn(evidencePlus901Labs,id))continue;
      if(bank===evidencePlus901Labs&&![reading868Labs,reading869Labs,reading870Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier evidenceplus activity '+id);
      if([chemistry877Labs,chemistry874Labs,chemistry879Labs].includes(bank)&&Object.hasOwn(force901Labs,id))continue;
      if(bank===force901Labs&&![chemistry877Labs,chemistry874Labs,chemistry879Labs].some(b=>Object.hasOwn(b,id)))throw Error('No earlier force activity '+id);
      add([id],model,title,run);
    }
  }
  const orderCases = [
    ['math.median-ordered','找到队伍中间的数','把 5 个数从小到大排列，看看中位数落在哪一格。',
      ['3','6','8','12','21'],'从两端各拿走两个数，留下的 8 就是中位数。最大数改成 100，中间仍是 8。'],
    ['english.give-landmark-route-in-order','带同学走到图书馆','学校门口 → 公园左转 → 过桥 → 图书馆。把这条路线讲给同学听。',
      ['Start at the school gate.','Turn left at the park.','Cross the bridge.','The library is on your right.'],'先说出发点，再依次用地标描述转弯和过桥，最后说明目的地在哪一侧。'],
    ['english.family-before-after-routine-sequence','Read the note','Pack your bag after dinner. Read a book before bed, but after packing.',
      ['Have dinner.','Pack my bag.','Read a book.','Go to bed.'],'after 说明整理书包在晚饭之后，before 说明读书在睡觉之前。'],
    ['english.plant-care-read-and-do-sequence','照料卡上的先后顺序','First check the soil. If it is dry, water it. Then write down the date. 今天土壤是干的。',
      ['Check the soil.','Water the plant.','Write down the date.'],'First 标出起点，If 说明浇水的条件，Then 把记录排在后面。'],
    ['it.protocol-encode-order-reassemble','复原乱序消息','发送端给每个小包标了序号。按从 01 到 04 的约定还原消息。',
      ['01　蓝','02　色','03　星','04　球'],'接收顺序可能不同。相同的编号规则让双方能按原顺序拼出“蓝色星球”。'],
    ['labor.run-a-community-service-task-from-checklist-to-feedback','整理图书角的服务单','先确认需求，按对方约定完成服务，再请对方验收。',
      ['询问低年级同学找书时遇到的困难','根据回答设计分类标签','按标签整理图书','请同学试着找书并记录反馈'],'用真实的找书结果检查分类办法，再决定哪些标记需要调整。'],
    ['labor.read-a-craft-diagram-before-choosing-a-process','纸盒制作工序','按照展开图做一个纸盒。先核对尺寸，再加工和检查。',
      ['对照图纸核对盒底尺寸','在纸上标出裁剪线与折线','按标记折成盒子','试放物品并检查尺寸'],'先核对要装的物品与底面大小，制作后再用同一件物品试装。'],
    ['practice.junior-inquiry','调查校园候车时间','为解释放学后排队多久，按先设计、后取样、再分析的顺序完成调查。',
      ['确定候车时间从何时算起','按照同一规则记录一周','整理每天的等待时长','说明这一周的结果及适用范围'],'仅凭这一周的记录不能断言全年都是如此。'],
    ['pe.pause-name-a-feeling-and-reset-a-team-task','重新开始合作','两位队友都想传最后一球。按“暂停、表达、协商、再试”的约定处理。',
      ['暂停争论','说出自己没接到球时的感受','商量轮换接应的办法','按约定再试一轮'],'先说具体感受，再提出能执行的分工，下一轮看是否都有参与机会。'],
    ['history.r848.019','从建金到灭辽','把事件放回时间顺序。',['阿骨打建立金政权','金灭辽'],'1115 年建金，1125 年灭辽。两个事件相隔十年。'],
    ['history.r844.017','从访问到建交','先判断公报发布和正式建交的顺序。',['尼克松访华','中美发表建交公报','中美正式建交'],'1972 年访华，1978 年发表建交公报，1979 年 1 月 1 日正式建交。'],
    ['history.wwi-rivalry-and-prewar-alliance-structure','战前结盟与参战','按意大利在不同时期的行动排列事件。',['三国同盟形成','三国协约形成','意大利宣布中立','意大利加入协约国一方参战'],'依次为 1882、1907、1914、1915 年。战前的盟友未必在战争中一起参战。']
  ];
  const sequences=new Map(orderCases.map(([id,...args])=>[id,args]));
  function order(root,out,[title,question,cards,why]){
    const list=make('ol','','lab-sequence');
    list.setAttribute('aria-label',title);
    const rows=[];
    const report=check=>{
      const order=[...list.children];
      order.forEach((row,i)=>{
        const [up,down]=row.querySelectorAll('button');
        up.disabled=!i;
        down.disabled=i===order.length-1;
        row.querySelector('small').textContent=String(i+1);
        row.classList.toggle('lab-median',check&&title==='找到队伍中间的数'&&i===2&&order.every((v,j)=>v===rows[j]));
      });
      const first=order.findIndex((v,i)=>v!==rows[i]);
      out.textContent=!check?'拖动词条或用上下箭头调整顺序，再核对。':
        first<0?'顺序正确。'+why:'从第 '+(first+1)+' 步开始再想一想。这里应先发生什么？';
    };
    for(const text of cards){
      const li=make('li'),handle=make('span',text,'order-handle');
      const shift=direction=>{
        const neighbor=direction<0?li.previousElementSibling:li.nextElementSibling;
        if(!neighbor)return;
        if(direction<0) list.insertBefore(li,neighbor);
        else list.insertBefore(neighbor,li);
        report(false);
        const buttons=li.querySelectorAll('button');
        const focus=buttons[direction<0?0:1];
        (focus.disabled?buttons[direction<0?1:0]:focus).focus({preventScroll:true});
      };
      const up=button('↑',()=>shift(-1)),down=button('↓',()=>shift(1));
      up.setAttribute('aria-label','上移 '+text);down.setAttribute('aria-label','下移 '+text);
      li.append(make('small'),handle,up,down); rows.push(li);
    }
    list.append(...rows.slice(1).reverse(),rows[0]); // deterministic reset
    root.append(make('p',question),list,button('核对顺序',()=>report(true),'order-check'));
    report(false);
    Sortable.create(list,{animation:matchMedia('(prefers-reduced-motion: reduce)').matches?0:150,
      handle:'.order-handle',ghostClass:'order-drag',onEnd:()=>report(false)});
  }
  function dispose(parent){
    observationCompare.dispose(parent);
    parent.querySelectorAll('audio').forEach(player=>player.pause());
    parent.querySelectorAll('.scene-coach').forEach(section=>section.cancelGeneration?.());
    parent.querySelectorAll('.lab-sequence,.language-sort,.story-sort').forEach(list=>Sortable.get(list)?.destroy());
  }
  for (const [id,args] of sequences) {
    if(!topicLabs.has(id)&&!routes.has(id))add([id],'order',args[0],(root,out)=>order(root,out,args));
  }
  // A drawing is stored in row order. Changing the reader's convention does
  // not change the bits, which is the central distinction in this activity.
  add(['it.encode-and-reconstruct-an-image-with-a-shared-scan-order'],'pixels','用 16 位传一幅图',(root,out)=>{
    const wrap=make('div','','pixel-stage'), buttons=[],copy=[];
    const input=make('div','','pixel-grid'),receiver=make('div','','pixel-grid'),code=make('code');
    let columns=false;
    const modes=make('div','','topic-input');
    function paint(){
      const bits=buttons.map(b=>Number(b.getAttribute('aria-pressed')==='true'));
      const read=bits.map((_,i)=>bits[columns?i%4*4+Math.floor(i/4):i]);
      code.textContent=bits.join('').match(/.{4}/g).join(' ');
      copy.forEach((v,i)=>v.dataset.on=String(read[i]));
      const delta=bits.reduce((n,v,i)=>n+Number(v!==read[i]),0);
      out.textContent=columns?(delta? '有 '+delta+' 格不同。发送端按行读取，接收端按列填入，同一串数字成了另一幅图。':'这幅图沿主对角线对称，两种顺序恰好相同。试着只改右上角。'):'两边都按行，从上到下、从左到右，每 4 位换一行。1 表示涂色，0 表示留白。';
      [...modes.children].forEach((m,i)=>m.setAttribute('aria-pressed',String(i===Number(columns))));
    }
    for(let i=0;i<16;i++){
      const b=button('',()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));paint()});
      b.setAttribute('aria-label','第 '+(1+Math.floor(i/4))+' 行第 '+(1+i%4)+' 列');
      b.setAttribute('aria-pressed',String('1000100010001111'[i]==='1'));
      const spot=make('span');
      buttons.push(b);input.append(b);copy.push(spot);receiver.append(spot);
    }
    for(const [title,grid] of [['发送端 · 点击方格',input],['接收端',receiver]]){
      const part=make('div');part.append(make('strong',title),grid);wrap.append(part);
    }
    for (const [i,name] of ['按行接收','按列接收'].entries())
      modes.append(button(name,()=>{columns=!!i;paint()}));
    root.append(wrap,code,modes);paint();
  });
  lastSeen.clear();
  const companionLessons=new Map();
  for(const [id,lab] of [...Object.entries(evidence879Labs).map(([id,lab])=>[id,studio884Labs[id]||lab]),...Object.entries(reasoning880Labs),...Object.entries(evidence881Labs).map(([id,lab])=>[id,wave900Labs[id]||lab]),...Object.entries(cases882Labs)]){
    if(companionLessons.has(id)||(!routes.has(id)&&!topicLabs.has(id)))throw Error('Unknown or duplicate paired activity '+id);
    const restored=restored881Labs[id];
    if(restored&&restored.model!==routes.get(id)?.model)throw Error('Earlier activity has changed '+id);
    companionLessons.set(id,restored||routes.get(id));
    routes.set(id,lab);
  }
  function create(id,original=false){
    const route=original==='previous'?(companionLessons.get(id)||previousRoutes.get(id)):
      original?companionLessons.get(id):routes.get(id);
    if (!route) {
      const box=topicLabs.create(id);
      if(box.querySelector('.topic-figure')){
        observationCompare.mount(box);
        box.querySelector('.topic-head button').onclick=()=>replace(box,id,original);
      }
      if(sequences.has(id)){
        const details=make('details','','order-challenge');
        const content=make('div'),out=make('p','','topic-result');
        out.setAttribute('role','status');
        details.append(make('summary','挑战 · 排一排先后顺序'),content,out);
        details.ontoggle=()=>{
          if(details.open && !content.children.length)order(content,out,sequences.get(id));
        };
        box.append(details);
        const reset=box.querySelector('.topic-head button');
        reset.onclick=()=>replace(box,id,original);
      }
      return box;
    }
    const box=make('section','','topic-lab');
    box.dataset.model=route.model;
    box.setAttribute('aria-label',route.title);
    const head=make('div','','topic-head'),out=make('output','','topic-result');
    out.setAttribute('role','status');
    head.append(make('strong',route.title),button('重置',()=>replace(box,id,original)));
    box.append(head);
    route.run(box,out,id);
    box.append(out);
    // Capture the controls and picture of this activity only. A nested
    // sequence or pixel editor may have its own independent comparison.
    const paired=!original&&companionLessons.has(id);
    const source=paired?box.querySelector('.project-lab'):box;
    observationCompare.mount(source);
    if(paired){
      const panel=source.querySelector(':scope > .obs-pair');
      if(panel)box.append(panel);
      const extra=make('details','','case-extension');
      extra.append(make('summary','换个角度 · 打开原活动'));
      extra.ontoggle=()=>{
        if(extra.open&&extra.children.length===1)extra.append(create(id,true));
      };
      if(id==='math.median-ordered'||id==='it.encode-and-reconstruct-an-image-with-a-shared-scan-order'){
        extra.append(create(id,true));
      }
      if(['geography.r848.010','history.qin-unification-timeline','civics.follow-water-scene'].includes(id)){
        extra.open=true;
        extra.append(create(id,true));
      }
      box.append(extra);
    }
    if(Object.hasOwn(cases878Labs,id)){
      const practice=make('details','','case-extension');
      practice.append(make('summary','再试一次 · 归类与情境选择'));
      practice.append(topicLabs.create(id));
      box.append(practice);
    }
    if(route.model==='moon')box.append(make('small','月相估算 · SunCalc 1.9.0 © Vladimir Agafonkin'));
    return box;
  }
  function replace(box,id,original=false){
    dispose(box);
    const fresh=create(id,original);
    box.replaceWith(fresh);
    fresh.querySelector('button').focus({preventScroll:true});
  }
  function enhance(key,box){
    const fields=[...box.querySelectorAll('input[type=range],select')];
    const output=box.querySelector('output');
    if(!fields.length||!output||!box.querySelector('svg'))return box;
    const panel=make('div','','experiment-log'),record=make('div','','experiment-reading');
    record.hidden=true;
    let previous;
    const snapshot=button('记下这一组',()=>{
      previous=fields.map(f=>f.value);
      const caption=fields.map(f=>f.tagName==='SELECT'?f.selectedOptions[0].textContent:
        (f.getAttribute('aria-label')||f.parentNode.querySelector('span')?.textContent||'物距')+' '+(f.getAttribute('aria-valuetext')||f.value)).join(' · ');
      const svg=box.querySelector('svg').cloneNode(true);
      svg.removeAttribute('id');
      svg.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      record.replaceChildren(make('strong','上次记录 · '+caption),svg,make('p',output.textContent),restore);
      record.hidden=false;
      snapshot.textContent='用当前结果更新记录';
      dismiss.hidden=false;
    });
    const restore=button('恢复这组条件',()=>{
      fields.forEach((f,i)=>{
        f.value=previous[i];
        f.dispatchEvent(new Event('input',{bubbles:true}));
        f.dispatchEvent(new Event('change',{bubbles:true}));
      });
    });
    const dismiss=button('清除记录',()=>{
      record.replaceChildren();
      dismiss.hidden=record.hidden=true;
      snapshot.textContent='记下这一组';
    });
    dismiss.hidden=true;
    panel.append(snapshot,dismiss,record);
    box.append(panel);
    return box;
  }
  const replacements={...mathScenes,...compareLabs,...mechanicsScenes,...physicsScenes,...numberScenes,...earthScenes,...scienceEarthScenes,...forcesScenes};
  const special=new Map([
    ['物理/电阻与欧姆定律','circuit'],['科学/电阻与欧姆定律','circuit'],
    ['生物/细胞结构与功能','cell'],['科学/细胞结构与功能','cell']
  ]);
  const guided={...lifeCards,...civicCards,...studioCards,...natureCards};
  const independent={...matterScenes,
    '化学/二氧化碳的检验与去向':boundary879.create,...sourceScenes,...organismScenes,...forumScenes};
  const hasCard=k=>special.has(k)||Object.hasOwn(guided,k)||Object.hasOwn(independent,k)||Object.hasOwn(languageScenes,k)||Object.hasOwn(replacements,k)||studyLabs.has(k);
  function card(k,id){
    if(Object.hasOwn(independent,k))return independent[k](id);
    if(Object.hasOwn(languageScenes,k)){
      const current=languageScenes[k](id);
      if(!studyLabs.has(k))return current;
      // Keep the original seven practice widgets available alongside the
      // new activity. Resetting either one leaves the other intact.
      const group=make('div','','language-pair'),extra=make('details','','study-fold language-extra');
      extra.append(make('summary','再练一次 · 原有练习'));
      extra.ontoggle=()=>{
        if(extra.open&&extra.children.length===1)extra.append(studyLabs.create(k));
      };
      group.append(current,extra);
      return group;
    }
    const scene=guided[k];
    if(!scene&&!special.has(k))return enhance(k,replacements[k]?.(id)||studyLabs.create(k));
    const model=scene?.model||special.get(k);
    const box=make('section','','topic-lab');
    box.dataset.model=model;
    const title=scene?scene.title:model==='cell'?'打开细胞 · 从整体到内部':'欧姆定律 · 改变电压与电阻';
    box.setAttribute('aria-label',title);
    const head=make('div','','topic-head'),out=make('output','','topic-result');
    out.setAttribute('role','status');
    head.append(make('strong',title),button('重置',()=>{
      const fresh=card(k,id);
      box.replaceWith(fresh);
      fresh.querySelector('button').focus({preventScroll:true});
    }));
    box.append(head);
    if(scene)scene.run(box,out,id);
    else if(model==='cell'){
      const focus=[[/membrane|boundary/,'membrane'],[/wall/,'wall'],[/vacuole/,'vacuole'],
        [/mitochondrion|energy-maps/,'mitochondrion'],[/chloroplast|green-granules|leaf-color/,'chloroplast']];
      cellLab(box,out,{kind:/animal-cell/.test(id)&&!/plant/.test(id)?'animal':'plant',
        focus:focus.find(([pat])=>pat.test(id))?.[1]});
    }else circuitLab(box,out);
    box.append(out);
    return box;
  }
  const questionMedia=q=>Object.hasOwn(listeningPeaks,q.audio)||pictures.has(q.id)||!!q.readingFrame;
  function media(lesson) {
    // Extra questions retain the parent's full activity alongside their own media.
    return !!lesson && !lesson.practiceTopic && lesson.grade>=1 && lesson.grade<=9 &&
      lesson.pair.some(questionMedia);
  }
  const prefersFocused=k=>Object.hasOwn(organismScenes,k)||Object.hasOwn(forumScenes,k)||Object.hasOwn(forcesScenes,k)||Object.hasOwn(sourceScenes,k)||Object.hasOwn(studioCards,k)||Object.hasOwn(matterScenes,k);
  const focusedBanks=[physicsPlusLabs,cellPlusLabs,geoNewLabs,mathPlusLabs,geometryLabs,englishPlusLabs,deepLabs,opticLabs,chemPlusLabs,historyPlusLabs,earthMoreLabs,artsPlusLabs,sportPlusLabs,laborPlusLabs,primaryMoreLabs,itPlusLabs,sportMoreLabs,mechanicsLabs,expandLabs,artsMoreLabs,algebraLabs,timetableLabs,learnLabs,geoPlusLabs,numbersLabs,englishMoreLabs,practiceMoreLabs,physics861Labs,maths861Labs,humanLabs,topics861Labs,itExtra861Labs,physical862Labs,geometry862Labs,plantsLabs,chem862Labs,labs862,chemistry863Labs,maths863Labs,reading863Labs,discovery863Labs,labs863,biology864Labs,maths864Labs,reading864Labs,labs864,history865Labs,maths865Labs,reading865Labs,labs865,civics866Labs,maths866Labs,reading866Labs,labs866,human867Labs,maths867Labs,reading867Labs,labs867,other868Labs,maths868Labs,reading868Labs,labs868,atlas869Labs,maths869Labs,reading869Labs,labs869,history870Labs,maths870Labs,reading870Labs,labs870,lab871Labs,maths871Labs,reading871Labs,labs871,civics872Labs,atlas872Labs,reading872Labs,labs872,history873Labs,biology873Labs,reading873Labs,labs873,chemistry874Labs,science874Labs,practice874Labs,labs874,history875Labs,biology875Labs,civics875Labs,labs875,physics876Labs,science876Labs,civics876Labs,labs876,geography877Labs,chemistry877Labs,labs877,physics878Labs,biology878Labs,cases878Labs,labs878,math879Labs,chemistry879Labs,labs879,science880Labs,english880Labs,labs880,geography881Labs,variants881Labs,labs881,digital882Labs,storyboard882Labs,labs882,geography883Labs,physics883Labs,models883Labs,labs883,biology884Labs,chemistry884Labs,studio884Labs,labs884,history885Labs,world885Labs,science885Labs,remaining885Labs,timetable885Labs,labs885,civics886Labs,art886Labs,reading886Labs,lessons886Labs,labs886,civicMore887Labs,reading887Labs,lessons887Labs,labs887,civicMore888Labs,reading888Labs,pages888Labs,labs888,nature889Labs,math889Labs,labs889,human890Labs,math890Labs,labs890,stats891Labs,quantity891Labs,labs891,lingua892Labs,inquiry892Labs,focus892Labs,labs892,evidence893Labs,mechanism893Labs,labs893,passage894Labs,explorer894Labs,recordLabs894,labs894,narrative895Labs,field895Labs,recordLabs895,labs895,source896Labs,horizon896Labs,recordLabs896,labs896,scenes897Labs,spectrum897Labs,recordLabs897,labs897,contrast898Labs,kinetic898Labs,recordLabs898,labs898,meaning899Labs,motion899Labs,labs899,dialogue900Labs,wave900Labs,solids900Labs,labs900,evidencePlus901Labs,force901Labs,land901Labs,labs901];
  return {version:'R901',previous,focused:id=>companionLessons.has(id)||focusedBanks.some(bank=>Object.hasOwn(bank,id)),prefersFocused,paired:id=>languagePairs.has(id),media,questionMedia,has:id=>topicLabs.has(id)||routes.has(id),create,hasCard,card,dispose,
    ids:()=>[...routes.keys()],keys:()=>[...new Set([...studyLabs.keys(),...special.keys(),...Object.keys(replacements),...Object.keys(languageScenes),...Object.keys(guided),...Object.keys(independent)])]};
})();

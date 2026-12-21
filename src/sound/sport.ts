import type { StationType } from "./types";

const sport: StationType[] = [{
    title: 'ES: esRadio Asturias',
    src: 'https://server9.emitironline.com:8822/;',
    br: 48
   },{
    title: 'ES: Radio Marca Barcelona',
    src: 'http://radioweb.radiomarcabarcelona.com:9000/stream',
    br: 96
   },{
    title: 'ES: Radio Marca Madrid',
    src: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIOMARCA_NACIONAL_SC',
    siteUrl: 'https://www.marca.com/radio.html',
    br: 128
   },{
    title: 'France: RMC Info Talk Sport',
    src: 'https://audio.bfmtv.com/rmcradio_128.mp3',
    br: 128
   },{
    title: 'Norway: Radio 3 Bodø',
    src: 'https://stream.radio3.no/Radio3Bodo48',    
    siteUrl: 'https://www.radio3bodo.no',
    br: 48
  },{
    title: 'Swiss: Global Sport Suisse',
    src: 'http://live7.avf.ch:8000/globalfm',
    br: 96
  },{
    title: 'UK: talkSPORT',    
    src: 'https://radio.talksport.com/stream',
    siteUrl: 'https://talksport.com',
    br: 64
  },{  
    title: 'UK: talkSPORT 2',
    src: 'https://talksport.live.stream.broadcasting.news/stream2',
    siteUrl: 'https://talksport.com',
    br: 128  
  }
]

export default sport

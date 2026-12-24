import type { StationType } from "./types";

const news: StationType[] = [{
    title: 'France: France Info',
    src: 'https://icecast.radiofrance.fr/franceinfo-hifi.aac',
    br: 192
   },{
    title: 'France: Slow English FM',
    src: 'https://slowenglish.fm/live.mp3'
   },{
    title: 'USA: Bloomberg AM New York, NY',
    src: 'https://20593.live.streamtheworld.com/WBBRNYAAC_SC',
    siteUrl: 'https://bloombergradio.com',
    br: 32
   },{
    title: 'USA: CNBC Radio',
    src: 'https://tunein.cdnstream1.com/6288_128.mp3',
    br: 128
  },{
    title: 'USA: CNN International',
    src: 'https://tunein.cdnstream1.com/3519_96.mp3',
    br: 96  
  },{
    title: 'USA: CNN',
    src: 'https://tunein.cdnstream1.com/2868_96.mp3',
    br: 96
  },{
    title: 'USA: NBC News',
    src: 'http://stream.revma.ihrhls.com/zc6043' 
  },{
    title: 'USA: NPR Radio',
    src: 'https://npr-ice.streamguys1.com/live.mp3',
    siteUrl: 'https://www.npr.org',
    br: 128
  }
]

export default news
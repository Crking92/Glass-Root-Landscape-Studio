/* Anonymous conceptual acreage examples. Local coordinates only. */
(function(g){'use strict';
function build({uid,plantById,hardObject}){const objects=[],add=o=>objects.push({id:uid(),...o}),bed=(points,material,extra={})=>add({type:'bed',points,material,...extra}),path=(x,y,w,h,material='dg')=>add({type:'path',x,y,w,h,material}),hard=(k,x,y,w=null,angle=0,extra={})=>objects.push({...hardObject(k,x,y,w,angle),...extra}),plant=(id,x,y,scale=1,angle=0)=>{const s=plantById(id);if(!s||s.id!==id)throw Error('Example plant missing: '+id);add({type:'plant',species:id,x,y,w:s.w*scale,h:s.w*scale,height:s.h*scale,angle});};
add({type:'house',x:68,y:17,w:52,h:36,height:13,architecture:{roof:'gable',finish:'limestone',roofFinish:'metal',porch:true,garage:false}});
path(126,0,14,55,'gravel');path(92,53,8,19,'dg');path(65,55,23,11,'gravel');
bed([[58,8],[118,8],[122,15],[60,15]],'mulch');
bed([[49,20],[65,18],[65,49],[48,54],[43,37]],'mulch');
bed([[12,26],[38,22],[44,47],[36,63],[13,58]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
bed([[146,15],[190,13],[190,67],[166,75],[146,56]],'grass',{groundHabitat:{coverage:'patchy',mowing:'reduced'}});
bed([[11,83],[29,78],[35,98],[29,139],[10,146]],'leaflitter',{groundHabitat:{coverage:'dense'}});
bed([[46,89],[89,84],[140,91],[158,113],[149,153],[110,171],[62,164],[42,141]],'grass',{groundHabitat:{coverage:'patchy',mowing:'none'}});
bed([[10,165],[40,165],[55,193],[49,209],[11,209]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
bed([[157,166],[188,160],[190,204],[157,205],[145,188]],'grass',{groundHabitat:{coverage:'patchy',mowing:'none'}});
bed([[153,81],[176,83],[188,102],[181,120],[158,114],[150,99]],'soil',{feature:'rain',basinDepth:.45,smooth:true});
bed([[119,179],[138,176],[148,188],[142,204],[124,207],[111,194]],'soil',{feature:'pond',basinDepth:.75,seasonalState:'filled',smooth:true});
bed([[68,73],[87,68],[113,69],[137,78],[132,85],[109,78],[87,77],[71,81]],'dg',{walkway:true});
bed([[68,73],[48,76],[35,93],[35,144],[52,171],[75,182],[73,189],[46,177],[28,147],[28,90],[44,69],[68,66]],'dg',{walkway:true});
bed([[75,182],[106,181],[111,189],[107,195],[101,189],[75,190]],'dg',{walkway:true});
bed([[137,78],[151,84],[165,112],[162,145],[146,171],[119,186],[114,179],[140,165],[155,142],[157,114],[145,91],[132,85]],'dg',{walkway:true});
path(78,90,5,68,'dg');path(83,124,43,5,'dg');
hard('bench',65,173,null,12);hard('bench',150,136,null,90);
hard('wildlifebasin',53,60,null,18,{ecoObject:{stone:'limestone',water:'filled'}});
hard('rockpile',164,182,null,25,{stone:{material:'limestone',fragments:15}});
hard('brushpile',19,192,null,35,{habitat:{density:35,decay:1}});
hard('hollowlog',25,123,null,72,{habitat:{decay:2,density:3}});
hard('rootedstump',21,97,null,5);
hard('deadhedge',178,139,25,90,{ecoObject:{density:15}});
hard('dormantstems',115,151,null,0,{ecoObject:{density:38,seedheads:true}});
hard('splitrail',38,6,56,0,{fence:{spacing:8,wildness:1,rails:2}});
hard('splitrail',165,6,40,0,{fence:{spacing:8,wildness:1,rails:2}});
for(const [id,x,y,k] of [['p8',23,43,.9],['tz-quercus-buckleyi',23,111,.8],['p8',29,183,.9],['tz-diospyros-texana',45,202,.8],['tz-diospyros-texana',180,33,.75],['p7',59,9,.55],['p7',153,32,.75],['tz-ilex-decidua',174,91,.55],['tz-forestiera-pubescens',18,70,.7],['tz-ageratina-havanensis',19,53,.8],['tz-ageratina-havanensis',26,51,.8],['tz-ageratina-havanensis',31,48,.8]])plant(id,x,y,k);
const clusters=[
 ['p6',[[51,25],[49,31],[49,38],[53,46],[74,11],[83,11],[104,11],[113,11]]],
 ['p9',[[58,58],[64,62],[68,64],[145,60],[151,65],[155,70]]],
 ['tz-salvia-farinacea',[[52,53],[56,52],[59,51],[63,53],[87,11],[91,11],[95,11],[98,11],[103,8],[146,75],[149,73],[152,72]]],
 ['p4',[[60,9],[66,10],[70,12],[111,13],[115,12],[52,22],[55,24],[58,27],[54,41],[58,44],[62,47]]],
 ['p1',[[46,62],[40,65],[66,88],[69,92],[93,91],[137,94],[144,98],[151,105],[151,134],[145,147],[139,155],[132,161],[102,166],[96,167],[64,154],[50,143],[156,95],[160,103],[167,109],[176,108]]],
 ['p0',[[52,100],[54,103],[58,102],[67,111],[70,114],[62,123],[65,126],[69,133],[57,140],[61,145],[89,100],[94,103],[105,111],[110,114],[118,105],[123,109],[131,118],[135,115],[136,139],[133,143],[127,148],[119,158],[104,156],[99,149],[88,142],[89,135]]],
 ['p2',[[48,111],[51,114],[55,118],[59,128],[62,130],[67,142],[70,145],[89,112],[94,114],[99,115],[105,117],[116,118],[125,119],[139,125],[145,130],[130,133],[122,138],[117,141],[109,144],[95,160],[92,157],[86,155]]],
 ['tz-ratibida-columnifera',[[57,106],[59,109],[61,110],[66,117],[68,119],[87,96],[91,98],[107,104],[110,106],[126,112],[128,114],[140,137],[143,140],[127,154],[130,156],[98,148]]],
 ['tz-asclepias-asperula',[[63,96],[65,99],[95,107],[98,109],[127,102],[130,104],[140,151],[142,153]]],
 ['tz-asclepias-viridis',[[53,135],[55,137],[105,154],[108,157],[117,135],[120,137]]],
 ['tz-symphyotrichum-oblongifolium',[[43,50],[45,53],[48,55],[147,56],[150,58],[154,58],[168,151],[170,155]]],
 ['tz-ruellia-nudiflora',[[21,55],[23,58],[25,60],[14,117],[16,120],[20,126],[13,181],[16,184],[35,194]]],
 ['tz-carex-texensis',[[14,93],[16,95],[15,98],[26,131],[27,135],[14,199],[17,202]]]
];for(const [id,pts] of clusters)for(let j=0;j<pts.length;j++)plant(id,...pts[j],.85+(j%4)*.08,(j*137.5)%360);
return {version:1,width:200,depth:218,boundary:[[1,1],[199,1],[199,217],[1,217]],objects};}
/* Anonymous illustrative acreage snapshot. Local coordinates only; no address, aerial or georeference. Natural arborist chips are the specified woodland trail surface. */
const acreageSnapshot={
  "version": 1,
  "width": 150,
  "depth": 290,
  "grade": {
    "x": -0.8,
    "y": -2
  },
  "planBearing": 135,
  "boundary": [
    [
      0,
      0
    ],
    [
      150,
      0
    ],
    [
      150,
      290
    ],
    [
      0,
      290
    ]
  ],
  "objects": [
    {
      "id": "acreage-1",
      "type": "bed",
      "points": [
        [
          0,
          0
        ],
        [
          150,
          0
        ],
        [
          150,
          174
        ],
        [
          133,
          190
        ],
        [
          108,
          158
        ],
        [
          104,
          143
        ],
        [
          47,
          143
        ],
        [
          34,
          171
        ],
        [
          0,
          193
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-2",
      "type": "bed",
      "points": [
        [
          0,
          0
        ],
        [
          120,
          0
        ],
        [
          120,
          5
        ],
        [
          0,
          5
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-3",
      "type": "bed",
      "points": [
        [
          130,
          0
        ],
        [
          150,
          0
        ],
        [
          150,
          5
        ],
        [
          130,
          5
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-4",
      "type": "bed",
      "points": [
        [
          0,
          5
        ],
        [
          10,
          5
        ],
        [
          10,
          10
        ],
        [
          0,
          10
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-5",
      "type": "bed",
      "points": [
        [
          35,
          5
        ],
        [
          65,
          5
        ],
        [
          65,
          10
        ],
        [
          35,
          10
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-6",
      "type": "bed",
      "points": [
        [
          90,
          5
        ],
        [
          110,
          5
        ],
        [
          110,
          10
        ],
        [
          90,
          10
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-7",
      "type": "bed",
      "points": [
        [
          135,
          5
        ],
        [
          150,
          5
        ],
        [
          150,
          10
        ],
        [
          135,
          10
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-8",
      "type": "bed",
      "points": [
        [
          0,
          10
        ],
        [
          5,
          10
        ],
        [
          5,
          40
        ],
        [
          0,
          40
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-9",
      "type": "bed",
      "points": [
        [
          40,
          10
        ],
        [
          65,
          10
        ],
        [
          65,
          15
        ],
        [
          40,
          15
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-10",
      "type": "bed",
      "points": [
        [
          140,
          10
        ],
        [
          150,
          10
        ],
        [
          150,
          25
        ],
        [
          140,
          25
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-11",
      "type": "bed",
      "points": [
        [
          40,
          15
        ],
        [
          60,
          15
        ],
        [
          60,
          20
        ],
        [
          40,
          20
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-12",
      "type": "bed",
      "points": [
        [
          135,
          25
        ],
        [
          150,
          25
        ],
        [
          150,
          30
        ],
        [
          135,
          30
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-13",
      "type": "bed",
      "points": [
        [
          120,
          30
        ],
        [
          125,
          30
        ],
        [
          125,
          35
        ],
        [
          120,
          35
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-14",
      "type": "bed",
      "points": [
        [
          65,
          35
        ],
        [
          70,
          35
        ],
        [
          70,
          40
        ],
        [
          65,
          40
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-15",
      "type": "bed",
      "points": [
        [
          30,
          40
        ],
        [
          35,
          40
        ],
        [
          35,
          45
        ],
        [
          30,
          45
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-16",
      "type": "bed",
      "points": [
        [
          85,
          40
        ],
        [
          90,
          40
        ],
        [
          90,
          45
        ],
        [
          85,
          45
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-17",
      "type": "bed",
      "points": [
        [
          115,
          40
        ],
        [
          120,
          40
        ],
        [
          120,
          45
        ],
        [
          115,
          45
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-18",
      "type": "bed",
      "points": [
        [
          30,
          45
        ],
        [
          40,
          45
        ],
        [
          40,
          50
        ],
        [
          30,
          50
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-19",
      "type": "bed",
      "points": [
        [
          90,
          45
        ],
        [
          95,
          45
        ],
        [
          95,
          55
        ],
        [
          90,
          55
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-20",
      "type": "bed",
      "points": [
        [
          30,
          50
        ],
        [
          55,
          50
        ],
        [
          55,
          60
        ],
        [
          30,
          60
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-21",
      "type": "bed",
      "points": [
        [
          0,
          60
        ],
        [
          5,
          60
        ],
        [
          5,
          65
        ],
        [
          0,
          65
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-22",
      "type": "bed",
      "points": [
        [
          130,
          60
        ],
        [
          150,
          60
        ],
        [
          150,
          65
        ],
        [
          130,
          65
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-23",
      "type": "bed",
      "points": [
        [
          0,
          65
        ],
        [
          10,
          65
        ],
        [
          10,
          70
        ],
        [
          0,
          70
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-24",
      "type": "bed",
      "points": [
        [
          140,
          65
        ],
        [
          150,
          65
        ],
        [
          150,
          70
        ],
        [
          140,
          70
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-25",
      "type": "bed",
      "points": [
        [
          0,
          70
        ],
        [
          5,
          70
        ],
        [
          5,
          80
        ],
        [
          0,
          80
        ]
      ],
      "material": "tallgrass"
    },
    {
      "id": "acreage-26",
      "type": "bed",
      "points": [
        [
          0,
          193
        ],
        [
          24,
          183
        ],
        [
          39,
          200
        ],
        [
          36,
          222
        ],
        [
          28,
          244
        ],
        [
          28,
          266
        ],
        [
          27,
          290
        ],
        [
          0,
          290
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-27",
      "type": "bed",
      "points": [
        [
          112,
          178
        ],
        [
          133,
          190
        ],
        [
          150,
          178
        ],
        [
          150,
          290
        ],
        [
          103,
          290
        ],
        [
          99,
          267
        ],
        [
          117,
          242
        ],
        [
          108,
          220
        ]
      ],
      "material": "shortgrass",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-28",
      "type": "bed",
      "points": [
        [
          24,
          210
        ],
        [
          20,
          142
        ],
        [
          130,
          145
        ],
        [
          118,
          203
        ],
        [
          133,
          219
        ],
        [
          146,
          245
        ],
        [
          150,
          290
        ],
        [
          0,
          290
        ],
        [
          0,
          261
        ],
        [
          29,
          229
        ]
      ],
      "material": "shortgrass",
      "groundHabitat": {
        "coverage": "sparse"
      }
    },
    {
      "id": "acreage-29",
      "type": "bed",
      "points": [
        [
          82,
          195
        ],
        [
          101,
          193
        ],
        [
          113,
          204
        ],
        [
          111,
          219
        ],
        [
          93,
          227
        ],
        [
          80,
          218
        ]
      ],
      "material": "shortgrass",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-30",
      "type": "bed",
      "points": [
        [
          114,
          217
        ],
        [
          113,
          224
        ],
        [
          109,
          233
        ],
        [
          102,
          240
        ],
        [
          94,
          240
        ],
        [
          87,
          236
        ],
        [
          83,
          230
        ],
        [
          82,
          224
        ],
        [
          86,
          216
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-31",
      "type": "bed",
      "points": [
        [
          82,
          242
        ],
        [
          79,
          247
        ],
        [
          72,
          248
        ],
        [
          66,
          246
        ],
        [
          63,
          241
        ],
        [
          64,
          236
        ],
        [
          69,
          231
        ],
        [
          75,
          231
        ],
        [
          80,
          235
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-32",
      "type": "bed",
      "points": [
        [
          96,
          225
        ],
        [
          105,
          224
        ],
        [
          109,
          229
        ],
        [
          106,
          235
        ],
        [
          100,
          236
        ],
        [
          96,
          232
        ]
      ],
      "material": "soil"
    },
    {
      "id": "acreage-33",
      "type": "bed",
      "points": [
        [
          48,
          92
        ],
        [
          104,
          92
        ],
        [
          104,
          144
        ],
        [
          98,
          148
        ],
        [
          53,
          148
        ],
        [
          46,
          144
        ]
      ],
      "material": "horseherb",
      "groundHabitat": {
        "coverage": "dense"
      }
    },
    {
      "id": "acreage-34",
      "type": "bed",
      "points": [
        [
          101,
          94
        ],
        [
          93,
          94
        ],
        [
          89,
          100
        ],
        [
          86,
          104
        ],
        [
          84,
          110
        ],
        [
          85,
          115
        ],
        [
          88,
          119
        ],
        [
          92,
          122
        ],
        [
          97,
          122
        ],
        [
          101,
          121
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-35",
      "type": "bed",
      "points": [
        [
          47,
          104
        ],
        [
          53,
          103
        ],
        [
          59,
          106
        ],
        [
          63,
          111
        ],
        [
          65,
          116
        ],
        [
          64,
          122
        ],
        [
          60,
          125
        ],
        [
          54,
          126
        ],
        [
          47,
          127
        ]
      ],
      "material": "leaflitter",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-36",
      "type": "bed",
      "points": [
        [
          57,
          139
        ],
        [
          67,
          139
        ],
        [
          67,
          145
        ],
        [
          67,
          148
        ],
        [
          57,
          148
        ]
      ],
      "material": "gravel"
    },
    {
      "id": "acreage-37",
      "type": "bed",
      "points": [
        [
          102,
          156
        ],
        [
          105.5,
          156
        ],
        [
          105.5,
          146
        ],
        [
          102,
          146
        ]
      ],
      "material": "arboristchips",
      "walkway": true
    },
    {
      "id": "acreage-38",
      "type": "bed",
      "points": [
        [
          52,
          148
        ],
        [
          98,
          148
        ],
        [
          98,
          157.9
        ],
        [
          52,
          157.9
        ]
      ],
      "material": "gravel"
    },
    {
      "id": "acreage-39",
      "type": "bed",
      "points": [
        [
          90.6,
          87
        ],
        [
          95.4,
          87
        ],
        [
          95,
          90
        ],
        [
          91,
          90
        ]
      ],
      "material": "gravel",
      "walkway": true
    },
    {
      "id": "acreage-40",
      "type": "bed",
      "points": [
        [
          91,
          90
        ],
        [
          95,
          90
        ],
        [
          96,
          96
        ],
        [
          94,
          99
        ],
        [
          91,
          98
        ],
        [
          90.5,
          95
        ]
      ],
      "material": "gravel",
      "walkway": true
    },
    {
      "id": "acreage-41",
      "type": "bed",
      "points": [
        [
          84,
          94
        ],
        [
          89,
          93
        ],
        [
          90,
          96
        ],
        [
          87,
          99
        ],
        [
          83,
          98
        ]
      ],
      "material": "horseherb",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-42",
      "type": "bed",
      "points": [
        [
          97,
          92
        ],
        [
          102,
          92
        ],
        [
          102,
          97
        ],
        [
          99,
          99
        ],
        [
          96.5,
          96
        ]
      ],
      "material": "horseherb",
      "groundHabitat": {
        "coverage": "patchy"
      }
    },
    {
      "id": "acreage-43",
      "type": "house",
      "x": 49,
      "y": 158,
      "w": 52,
      "h": 32,
      "height": 18,
      "architecture": {
        "roof": "crossgable",
        "ridge": "x",
        "front": "south",
        "finish": "verticalsiding",
        "roofFinish": "charcoal",
        "pitch": 4,
        "floorHeight": 4,
        "rearDoor": true,
        "garage": false,
        "porch": false,
        "windows": true,
        "rearFacade": "photoAsymmetric"
      }
    },
    {
      "id": "acreage-44",
      "type": "bed",
      "points": [
        [
          35,
          290
        ],
        [
          36,
          278
        ],
        [
          39,
          264
        ],
        [
          44,
          251
        ],
        [
          48,
          238
        ],
        [
          49,
          224
        ],
        [
          47,
          211
        ],
        [
          48,
          202
        ],
        [
          54,
          197
        ],
        [
          67,
          195
        ],
        [
          71,
          195
        ],
        [
          70,
          206
        ],
        [
          69,
          215
        ],
        [
          65,
          226
        ],
        [
          62,
          241
        ],
        [
          58,
          254
        ],
        [
          53,
          268
        ],
        [
          50,
          279
        ],
        [
          49,
          290
        ]
      ],
      "material": "gravel",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-45",
      "type": "bed",
      "points": [
        [
          76.19824558013653,
          202.48684185102394
        ],
        [
          77.13574558013653,
          202.36184185102394
        ],
        [
          79.01074558013653,
          202.11184185102394
        ],
        [
          81.82324558013653,
          201.73684185102394
        ],
        [
          85.58404531432585,
          201.23540188646538
        ],
        [
          88.98322977528888,
          200.73181900335973
        ],
        [
          92.01366841116455,
          200.22674589738045
        ],
        [
          94.67810216631577,
          199.7192347059231
        ],
        [
          97.01880766279442,
          199.19907792892784
        ],
        [
          99.10902282002071,
          198.52481497498385
        ],
        [
          100.92225688585053,
          197.68793771383164
        ],
        [
          102.45563411748294,
          196.6656862260767
        ],
        [
          103.67892335123581,
          195.44239699232384
        ],
        [
          104.60448871549086,
          193.97691849892
        ],
        [
          105.20856548838836,
          192.31570737345186
        ],
        [
          105.5,
          190.49424167587912
        ],
        [
          105.5,
          188.625
        ],
        [
          105.5,
          186.6875
        ],
        [
          105.5,
          184.5625
        ],
        [
          105.5,
          182.25
        ],
        [
          105.5,
          179.75
        ],
        [
          105.5,
          177.1875
        ],
        [
          105.5,
          174.5625
        ],
        [
          105.5,
          171.875
        ],
        [
          105.5,
          169.125
        ],
        [
          105.5,
          167.0625
        ],
        [
          105.5,
          165.6875
        ],
        [
          105.5,
          165
        ],
        [
          102.5,
          165
        ],
        [
          102.5,
          165.6875
        ],
        [
          102.5,
          167.0625
        ],
        [
          102.5,
          169.125
        ],
        [
          102.5,
          171.875
        ],
        [
          102.5,
          174.5625
        ],
        [
          102.5,
          177.1875
        ],
        [
          102.5,
          179.75
        ],
        [
          102.5,
          182.25
        ],
        [
          102.5,
          184.5625
        ],
        [
          102.5,
          186.6875
        ],
        [
          102.5,
          188.625
        ],
        [
          102.5,
          190.25575832412088
        ],
        [
          102.29143451161164,
          191.55929262654814
        ],
        [
          101.89551128450914,
          192.64808150108
        ],
        [
          101.32107664876419,
          193.55760300767616
        ],
        [
          100.54436588251706,
          194.3343137739233
        ],
        [
          99.45274311414947,
          195.06206228616836
        ],
        [
          98.01597717997929,
          195.72518502501615
        ],
        [
          96.23119233720558,
          196.30092207107216
        ],
        [
          94.07189783368423,
          196.7807652940769
        ],
        [
          91.48633158883545,
          197.27325410261955
        ],
        [
          88.51677022471112,
          197.76818099664027
        ],
        [
          85.16595468567415,
          198.26459811353462
        ],
        [
          81.42675441986347,
          198.76315814897606
        ],
        [
          78.61425441986347,
          199.13815814897606
        ],
        [
          76.73925441986347,
          199.38815814897606
        ],
        [
          75.80175441986347,
          199.51315814897606
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-46",
      "type": "bed",
      "points": [
        [
          105.5,
          165
        ],
        [
          105.5,
          164.75
        ],
        [
          105.5,
          164.25
        ],
        [
          105.5,
          163.5
        ],
        [
          105.5,
          162.47500694058908
        ],
        [
          105.46696811174897,
          161.48405029305835
        ],
        [
          105.40010955183593,
          160.54803045427556
        ],
        [
          105.29829069982065,
          159.6656004034766
        ],
        [
          105.17329069982065,
          158.9156004034766
        ],
        [
          105.08760955183593,
          158.17303045427556
        ],
        [
          105.02946811174897,
          157.35905029305835
        ],
        [
          105,
          156.47500694058908
        ],
        [
          105,
          155.5
        ],
        [
          105,
          154.375
        ],
        [
          105,
          153.125
        ],
        [
          105,
          151.75
        ],
        [
          105,
          150.2050404272636
        ],
        [
          104.90108840555425,
          148.55651385316776
        ],
        [
          104.70454069982065,
          146.8531004034766
        ],
        [
          104.41142494785686,
          145.09440589169387
        ],
        [
          104.01979502246002,
          143.26679957317526
        ],
        [
          103.52651767070853,
          141.49100110686987
        ],
        [
          102.93292821259179,
          139.77618711675484
        ],
        [
          102.23879248581177,
          138.12348300537386
        ],
        [
          101.46085828177767,
          136.56761459730566
        ],
        [
          100.69847305479354,
          135.10637624558606
        ],
        [
          99.93473239108152,
          133.7061850287807
        ],
        [
          99.16944849827168,
          132.36693821636348
        ],
        [
          98.40240378770545,
          131.08853036541979
        ],
        [
          97.63334610219044,
          129.87085569668767
        ],
        [
          96.86198340914869,
          128.71381165712504
        ],
        [
          96.08797807002722,
          127.61730409336963
        ],
        [
          95.325,
          126.6
        ],
        [
          94.7625,
          125.85
        ],
        [
          94.3875,
          125.35
        ],
        [
          94.2,
          125.1
        ],
        [
          91.8,
          126.9
        ],
        [
          91.9875,
          127.15
        ],
        [
          92.3625,
          127.65
        ],
        [
          92.925,
          128.4
        ],
        [
          93.66202192997278,
          129.38269590663037
        ],
        [
          94.38801659085131,
          130.41118834287496
        ],
        [
          95.11665389780956,
          131.50414430331233
        ],
        [
          95.84759621229455,
          132.66146963458021
        ],
        [
          96.58055150172832,
          133.88306178363652
        ],
        [
          97.31526760891848,
          135.1688149712193
        ],
        [
          98.05152694520646,
          136.51862375441394
        ],
        [
          98.78914171822233,
          137.93238540269434
        ],
        [
          99.51120751418823,
          139.37651699462614
        ],
        [
          100.12957178740821,
          140.84881288324516
        ],
        [
          100.66098232929147,
          142.38399889313013
        ],
        [
          101.10520497753998,
          143.98320042682474
        ],
        [
          101.46357505214314,
          145.65559410830613
        ],
        [
          101.73295930017935,
          147.2718995965234
        ],
        [
          101.91141159444575,
          148.81848614683224
        ],
        [
          102,
          150.2949595727364
        ],
        [
          102,
          151.75
        ],
        [
          102,
          153.125
        ],
        [
          102,
          154.375
        ],
        [
          102,
          155.5
        ],
        [
          102,
          156.52499305941092
        ],
        [
          102.03303188825103,
          157.51594970694165
        ],
        [
          102.09989044816407,
          158.45196954572444
        ],
        [
          102.20170930017935,
          159.3343995965234
        ],
        [
          102.32670930017935,
          160.0843995965234
        ],
        [
          102.41239044816407,
          160.82696954572444
        ],
        [
          102.47053188825103,
          161.64094970694165
        ],
        [
          102.5,
          162.52499305941092
        ],
        [
          102.5,
          163.5
        ],
        [
          102.5,
          164.25
        ],
        [
          102.5,
          164.75
        ],
        [
          102.5,
          165
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-47",
      "type": "hard",
      "kind": "deck",
      "x": 75,
      "y": 153,
      "w": 46,
      "h": 10,
      "height": 4,
      "angle": 0,
      "deck": {
        "shape": "rectangle",
        "outline": [
          [
            -0.5,
            -0.5
          ],
          [
            0.5,
            -0.5
          ],
          [
            0.5,
            0.5
          ],
          [
            -0.5,
            0.5
          ]
        ],
        "finish": "treated",
        "pattern": "straight",
        "borderWidth": 0,
        "accentFinish": "hardwood",
        "breaker": false,
        "boardLength": 4,
        "boardWidth": 0.46,
        "gap": 0.025,
        "thickness": 0.12,
        "supports": true,
        "postSpacing": 6,
        "edges": [
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": true,
            "stairWidth": 16,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "none",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          }
        ]
      }
    },
    {
      "id": "acreage-48",
      "type": "hard",
      "kind": "deck",
      "x": 75,
      "y": 192,
      "w": 4.5,
      "h": 4,
      "height": 4,
      "angle": 0,
      "deck": {
        "shape": "rectangle",
        "outline": [
          [
            -0.5,
            -0.5
          ],
          [
            0.5,
            -0.5
          ],
          [
            0.5,
            0.5
          ],
          [
            -0.5,
            0.5
          ]
        ],
        "finish": "hardwood",
        "pattern": "straight",
        "borderWidth": 0,
        "accentFinish": "hardwood",
        "breaker": false,
        "boardLength": 4,
        "boardWidth": 0.46,
        "gap": 0.025,
        "thickness": 0.12,
        "supports": true,
        "postSpacing": 6,
        "edges": [
          {
            "rail": "none",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": false,
            "stairWidth": 4,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          },
          {
            "rail": "wood",
            "railHeight": 3,
            "stair": true,
            "stairWidth": 3,
            "offset": 0.5,
            "tread": 0.92,
            "tier": false,
            "tierDepth": 8,
            "tierWidth": 8,
            "tierDrop": 1.5,
            "tierRail": false,
            "feature": "none",
            "featureLength": 6,
            "featureDepth": 1.8,
            "featureHeight": 1.5,
            "featureOffset": 0.5,
            "featureFinish": "match"
          }
        ]
      }
    },
    {
      "id": "acreage-49",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 113.5,
      "y": 220.5,
      "w": 7.151067811865476,
      "h": 1.1514223708538909,
      "height": 0.5530943478210901,
      "angle": 98.130102354156,
      "stone": {
        "material": "limestone",
        "piece": 1.6525399479533767,
        "course": 0.5004876700070483,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-50",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 111,
      "y": 228.5,
      "w": 9.928857801796104,
      "h": 1.2495538715297032,
      "height": 0.5940992963177688,
      "angle": 113.96248897457818,
      "stone": {
        "material": "limestone",
        "piece": 1.8277747705887557,
        "course": 0.5341327559530411,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-51",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 105.5,
      "y": 236.5,
      "w": 9.979494936611665,
      "h": 1.258628640473516,
      "height": 0.5978912533407192,
      "angle": 135,
      "stone": {
        "material": "limestone",
        "piece": 1.8439797151312787,
        "course": 0.5372441053052055,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-52",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 98,
      "y": 240,
      "w": 8.08,
      "h": 1.2937520543747374,
      "height": 0.6125678227208725,
      "angle": 180,
      "stone": {
        "material": "limestone",
        "piece": 1.9067000970977457,
        "course": 0.5492864186427672,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-53",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 90.5,
      "y": 238,
      "w": 8.14225774829855,
      "h": 1.1543862422625208,
      "height": 0.5543328226596963,
      "angle": -150.25511870305778,
      "stone": {
        "material": "limestone",
        "piece": 1.6578325754687875,
        "course": 0.5015038544900072,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-54",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 85,
      "y": 233,
      "w": 7.291102550927979,
      "h": 1.1721404773980884,
      "height": 0.5617515566270583,
      "angle": -123.69006752597979,
      "stone": {
        "material": "limestone",
        "piece": 1.6895365667823006,
        "course": 0.5075910208222018,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-55",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 82.5,
      "y": 227,
      "w": 6.1627625302982185,
      "h": 1.5484476986363631,
      "height": 0.7189942169301946,
      "angle": -99.46232220802563,
      "stone": {
        "material": "limestone",
        "piece": 2.361513747564934,
        "course": 0.6366106395324673,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-56",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 84,
      "y": 220,
      "w": 9.02427190999916,
      "h": 1.1603075668909104,
      "height": 0.5568070904508448,
      "angle": -63.43494882292201,
      "stone": {
        "material": "limestone",
        "piece": 1.6684063694480544,
        "course": 0.5035340229340265,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-57",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 80.5,
      "y": 244.5,
      "w": 5.9109518948453,
      "h": 1.5876655634391375,
      "height": 0.7353816818656398,
      "angle": 120.96375653207352,
      "stone": {
        "material": "limestone",
        "piece": 2.43154564899846,
        "course": 0.6500567646077043,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-58",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 75.5,
      "y": 247.5,
      "w": 7.151067811865476,
      "h": 1.1916541242070253,
      "height": 0.5699054733293643,
      "angle": 171.86989764584402,
      "stone": {
        "material": "limestone",
        "piece": 1.7243823646554026,
        "course": 0.5142814140138373,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-59",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 69,
      "y": 247,
      "w": 6.404555320336759,
      "h": 1.2888207729417904,
      "height": 0.6105072515506768,
      "angle": -161.56505117707798,
      "stone": {
        "material": "limestone",
        "piece": 1.8978942373960543,
        "course": 0.5475956935800425,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-60",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 64.5,
      "y": 243.5,
      "w": 5.9109518948453,
      "h": 1.8432021841721036,
      "height": 0.8421594841004862,
      "angle": -120.96375653207352,
      "stone": {
        "material": "limestone",
        "piece": 2.887861043164471,
        "course": 0.7376693202875785,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-61",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 63.5,
      "y": 238.5,
      "w": 5.1790195135927855,
      "h": 1.7978273178898567,
      "height": 0.8231992721182616,
      "angle": -78.69006752597979,
      "stone": {
        "material": "limestone",
        "piece": 2.806834496231887,
        "course": 0.7221122232765224,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-62",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 66.5,
      "y": 233.5,
      "w": 7.151067811865476,
      "h": 1.5756161460105327,
      "height": 0.7303467467258299,
      "angle": -45,
      "stone": {
        "material": "limestone",
        "piece": 2.4100288321616654,
        "course": 0.6459255357750399,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-63",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 72,
      "y": 231,
      "w": 6.08,
      "h": 1.6647808608524666,
      "height": 0.7676048597133522,
      "angle": 0,
      "stone": {
        "material": "limestone",
        "piece": 2.5692515372365476,
        "course": 0.6764962951494171,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-64",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 77.5,
      "y": 233,
      "w": 6.483124237432849,
      "h": 1.1500068628806468,
      "height": 0.5525028677036989,
      "angle": 38.65980825409009,
      "stone": {
        "material": "limestone",
        "piece": 1.6500122551440124,
        "course": 0.5000023529876504,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-65",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 81,
      "y": 238.5,
      "w": 7.360109889280519,
      "h": 1.8450682167997305,
      "height": 0.8429392191627446,
      "angle": 74.05460409907715,
      "stone": {
        "material": "limestone",
        "piece": 2.8911932442852333,
        "course": 0.7383091029027647,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-66",
      "type": "hard",
      "kind": "fieldstonewall",
      "x": 126.5,
      "y": 147,
      "w": 8.14225774829855,
      "h": 1.4956375935153305,
      "height": 1.0721955958312839,
      "angle": -97.12501634890181,
      "stone": {
        "material": "limestone",
        "piece": 2.267209988420233,
        "course": 0.6185043177766848,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-67",
      "type": "hard",
      "kind": "fieldstonewall",
      "x": 115.5,
      "y": 155,
      "w": 4.203105625617661,
      "h": 1.2064798241839962,
      "height": 0.8863084584039976,
      "angle": -75.96375653207353,
      "stone": {
        "material": "limestone",
        "piece": 1.7508568288999933,
        "course": 0.5193645111487988,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-68",
      "type": "hard",
      "kind": "fieldstonewall",
      "x": 116.5,
      "y": 147,
      "w": 12.121594578792294,
      "h": 1.8306077446550362,
      "height": 1.2875335501353806,
      "angle": -85.23635830927383,
      "stone": {
        "material": "limestone",
        "piece": 2.865370972598279,
        "course": 0.7333512267388695,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-69",
      "type": "hard",
      "kind": "fieldstonewall",
      "x": 116,
      "y": 135.5,
      "w": 11.260339887498947,
      "h": 0.85,
      "height": 1,
      "angle": -100.30484646876603,
      "stone": {
        "material": "limestone",
        "piece": 1.25,
        "course": 0.45,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-70",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 99,
      "y": 121.5,
      "w": 4.203105625617661,
      "h": 1.4913075065368682,
      "height": 0.7485883779415907,
      "angle": 165.96375653207352,
      "stone": {
        "material": "limestone",
        "piece": 2.259477690244408,
        "course": 0.6170197165269262,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-71",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 94.5,
      "y": 122,
      "w": 5.08,
      "h": 1.2104233824528197,
      "height": 0.6221905221037688,
      "angle": 180,
      "stone": {
        "material": "limestone",
        "piece": 1.7578988972371778,
        "course": 0.5207165882695381,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-72",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 90,
      "y": 120.5,
      "w": 5.08,
      "h": 1.657117748753976,
      "height": 0.8232029869392892,
      "angle": -143.13010235415598,
      "stone": {
        "material": "limestone",
        "piece": 2.555567408489243,
        "course": 0.6738689424299347,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-73",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 86.5,
      "y": 117,
      "w": 5.08,
      "h": 1.8024260483530483,
      "height": 0.8885917217588717,
      "angle": -126.86989764584402,
      "stone": {
        "material": "limestone",
        "piece": 2.8150465149161583,
        "course": 0.7236889308639024,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-74",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 84.5,
      "y": 112.5,
      "w": 5.1790195135927855,
      "h": 1.831905446919359,
      "height": 0.9018574511137115,
      "angle": -101.30993247402021,
      "stone": {
        "material": "limestone",
        "piece": 2.8676882980702842,
        "course": 0.7337961532294945,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-75",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 85,
      "y": 107,
      "w": 6.404555320336759,
      "h": 1.676145517049406,
      "height": 0.8317654826722327,
      "angle": -71.56505117707799,
      "stone": {
        "material": "limestone",
        "piece": 2.5895455661596536,
        "course": 0.6803927487026535,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-76",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 87.5,
      "y": 102,
      "w": 5.08,
      "h": 1.8496702133135081,
      "height": 0.9098515959910786,
      "angle": -53.13010235415598,
      "stone": {
        "material": "limestone",
        "piece": 2.899411095202693,
        "course": 0.739886930278917,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-77",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 50,
      "y": 103.5,
      "w": 6.1627625302982185,
      "h": 1.3685569732850265,
      "height": 0.6438255924083861,
      "angle": -9.462322208025617,
      "stone": {
        "material": "limestone",
        "piece": 2.0402803094375472,
        "course": 0.574933819412009,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-78",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 56,
      "y": 104.5,
      "w": 6.7882039324993695,
      "h": 1.1500601888828799,
      "height": 0.552525150354632,
      "angle": 26.56505117707799,
      "stone": {
        "material": "limestone",
        "piece": 1.6501074801479998,
        "course": 0.500020636188416,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-79",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 61,
      "y": 108.5,
      "w": 6.483124237432849,
      "h": 1.1872453129504612,
      "height": 0.5680632200542999,
      "angle": 51.34019174590991,
      "stone": {
        "material": "limestone",
        "piece": 1.716509487411538,
        "course": 0.5127698215830153,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-80",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 64,
      "y": 113.5,
      "w": 5.465164807134505,
      "h": 1.5216826483079946,
      "height": 0.7078102494715549,
      "angle": 68.19859051364818,
      "stone": {
        "material": "limestone",
        "piece": 2.313719014835705,
        "course": 0.6274340508484554,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-81",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 64.5,
      "y": 119,
      "w": 6.1627625302982185,
      "h": 1.4120437370969963,
      "height": 0.6619968472869592,
      "angle": 99.46232220802563,
      "stone": {
        "material": "limestone",
        "piece": 2.117935244816065,
        "course": 0.5898435670046844,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-82",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 62,
      "y": 123.5,
      "w": 5.08,
      "h": 1.7540871906500373,
      "height": 0.8049221475216228,
      "angle": 143.13010235415598,
      "stone": {
        "material": "limestone",
        "piece": 2.728727126160781,
        "course": 0.70711560822287,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-83",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 57,
      "y": 125.5,
      "w": 6.1627625302982185,
      "h": 1.1539510120638448,
      "height": 0.5541509586123923,
      "angle": 170.5376777919744,
      "stone": {
        "material": "limestone",
        "piece": 1.6570553786854372,
        "course": 0.5013546327076039,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-84",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 50.5,
      "y": 126.5,
      "w": 7.151067811865476,
      "h": 1.737768600682498,
      "height": 0.7981033081423297,
      "angle": 171.86989764584402,
      "stone": {
        "material": "limestone",
        "piece": 2.6995867869330326,
        "course": 0.7015206630911421,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-85",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 53.5,
      "y": 136,
      "w": 5.465164807134505,
      "h": 1.3305851106641513,
      "height": 0.6279587783846633,
      "angle": -21.80140948635181,
      "stone": {
        "material": "limestone",
        "piece": 1.9724734119002705,
        "course": 0.5619148950848519,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-86",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 59,
      "y": 135,
      "w": 6.08,
      "h": 1.8411293872622767,
      "height": 0.8412933511060228,
      "angle": 0,
      "stone": {
        "material": "limestone",
        "piece": 2.8841596201112085,
        "course": 0.7369586470613521,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-87",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 66,
      "y": 136.5,
      "w": 4.203105625617661,
      "h": 1.8352656388891733,
      "height": 0.7743167464286812,
      "angle": -14.036243467926477,
      "stone": {
        "material": "limestone",
        "piece": 2.8736886408735236,
        "course": 0.7349482190477166,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-88",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 47,
      "y": 144.75,
      "w": 9.58,
      "h": 1.2144870609843395,
      "height": 0.4011551854990411,
      "angle": 90,
      "stone": {
        "material": "limestone",
        "piece": 1.7651554660434634,
        "course": 0.522109849480345,
        "gap": 0.025
      }
    },
    {
      "id": "acreage-89",
      "type": "hard",
      "kind": "buriedslab",
      "x": 75,
      "y": 119,
      "w": 4.6,
      "h": 3.2,
      "height": 0.18,
      "angle": 24,
      "stone": {
        "material": "limestone",
        "burial": 51
      }
    },
    {
      "id": "acreage-90",
      "type": "hard",
      "kind": "buriedslab",
      "x": 72.8,
      "y": 117.8,
      "w": 1.7,
      "h": 1.2,
      "height": 0.09,
      "angle": 45,
      "stone": {
        "material": "limestone",
        "burial": 57
      }
    },
    {
      "id": "acreage-91",
      "type": "hard",
      "kind": "buriedslab",
      "x": 78,
      "y": 127,
      "w": 4,
      "h": 2.7,
      "height": 0.15,
      "angle": 115,
      "stone": {
        "material": "limestone",
        "burial": 65
      }
    },
    {
      "id": "acreage-92",
      "type": "hard",
      "kind": "buriedslab",
      "x": 79.8,
      "y": 126.1,
      "w": 1.3,
      "h": 0.9,
      "height": 0.08,
      "angle": 80,
      "stone": {
        "material": "limestone",
        "burial": 35
      }
    },
    {
      "id": "acreage-93",
      "type": "hard",
      "kind": "buriedslab",
      "x": 63,
      "y": 137,
      "w": 3.8,
      "h": 2.5,
      "height": 0.2,
      "angle": 47,
      "stone": {
        "material": "limestone",
        "burial": 47
      }
    },
    {
      "id": "acreage-94",
      "type": "hard",
      "kind": "buriedslab",
      "x": 51,
      "y": 106,
      "w": 3.4,
      "h": 2.6,
      "height": 0.28,
      "angle": 70,
      "stone": {
        "material": "limestone",
        "burial": 42
      }
    },
    {
      "id": "acreage-95",
      "type": "hard",
      "kind": "buriedslab",
      "x": 91,
      "y": 211,
      "w": 5.8,
      "h": 3.4,
      "height": 0.22,
      "angle": 27,
      "stone": {
        "material": "limestone",
        "burial": 50
      }
    },
    {
      "id": "acreage-96",
      "type": "hard",
      "kind": "buriedslab",
      "x": 111,
      "y": 202,
      "w": 4.4,
      "h": 3,
      "height": 0.25,
      "angle": 54,
      "stone": {
        "material": "limestone",
        "burial": 65
      }
    },
    {
      "id": "acreage-97",
      "type": "hard",
      "kind": "buriedslab",
      "x": 121,
      "y": 216,
      "w": 6.5,
      "h": 3.1,
      "height": 0.3,
      "angle": 115,
      "stone": {
        "material": "limestone",
        "burial": 36
      }
    },
    {
      "id": "acreage-98",
      "type": "hard",
      "kind": "buriedslab",
      "x": 94,
      "y": 251,
      "w": 6,
      "h": 3.8,
      "height": 0.18,
      "angle": 20,
      "stone": {
        "material": "limestone",
        "burial": 61
      }
    },
    {
      "id": "acreage-99",
      "type": "hard",
      "kind": "buriedslab",
      "x": 119,
      "y": 263,
      "w": 5.2,
      "h": 4,
      "height": 0.24,
      "angle": 68,
      "stone": {
        "material": "limestone",
        "burial": 39
      }
    },
    {
      "id": "acreage-100",
      "type": "hard",
      "kind": "buriedslab",
      "x": 85,
      "y": 278,
      "w": 5.6,
      "h": 3.2,
      "height": 0.2,
      "angle": 8,
      "stone": {
        "material": "limestone",
        "burial": 38
      }
    },
    {
      "id": "acreage-101",
      "type": "hard",
      "kind": "buriedslab",
      "x": 104,
      "y": 271,
      "w": 3.5,
      "h": 2.8,
      "height": 0.35,
      "angle": 38,
      "stone": {
        "material": "limestone",
        "burial": 40
      }
    },
    {
      "id": "acreage-102",
      "type": "hard",
      "kind": "buriedslab",
      "x": 129,
      "y": 183,
      "w": 5.2,
      "h": 3.2,
      "height": 0.32,
      "angle": 95,
      "stone": {
        "material": "limestone",
        "burial": 50
      }
    },
    {
      "id": "acreage-103",
      "type": "hard",
      "kind": "buriedslab",
      "x": 116,
      "y": 172,
      "w": 3.5,
      "h": 2.5,
      "height": 0.21,
      "angle": 24,
      "stone": {
        "material": "limestone",
        "burial": 50
      }
    },
    {
      "id": "acreage-104",
      "type": "hard",
      "kind": "buriedslab",
      "x": 130,
      "y": 148,
      "w": 4.8,
      "h": 3.1,
      "height": 0.38,
      "angle": 120,
      "stone": {
        "material": "limestone",
        "burial": 50
      }
    },
    {
      "id": "acreage-105",
      "type": "hard",
      "kind": "fieldstone",
      "x": 68,
      "y": 135,
      "w": 2.9,
      "h": 1.9,
      "height": 1,
      "angle": 75,
      "stone": {
        "material": "limestone"
      }
    },
    {
      "id": "acreage-106",
      "type": "hard",
      "kind": "fieldstone",
      "x": 51,
      "y": 105,
      "w": 2.2,
      "h": 1.5,
      "height": 0.8,
      "angle": 35,
      "stone": {
        "material": "limestone"
      }
    },
    {
      "id": "acreage-107",
      "type": "hard",
      "kind": "fieldstone",
      "x": 49,
      "y": 109,
      "w": 2,
      "h": 1.4,
      "height": 0.7,
      "angle": 80,
      "stone": {
        "material": "limestone"
      }
    },
    {
      "id": "acreage-108",
      "type": "hard",
      "kind": "diningtable",
      "x": 103,
      "y": 228,
      "w": 3,
      "h": 3,
      "height": 2.5,
      "angle": 0,
      "furniture": {
        "finish": "steel",
        "fabric": "sand"
      }
    },
    {
      "id": "acreage-109",
      "type": "hard",
      "kind": "diningchair",
      "x": 100,
      "y": 228,
      "w": 1.9,
      "h": 2.1,
      "height": 3.1,
      "angle": 90,
      "furniture": {
        "finish": "steel",
        "fabric": "sand"
      }
    },
    {
      "id": "acreage-110",
      "type": "hard",
      "kind": "diningchair",
      "x": 105.7,
      "y": 228,
      "w": 1.9,
      "h": 2.1,
      "height": 3.1,
      "angle": -90,
      "furniture": {
        "finish": "steel",
        "fabric": "sand"
      }
    },
    {
      "id": "acreage-111",
      "type": "hard",
      "kind": "loungechair",
      "x": 100,
      "y": 233,
      "w": 2.4,
      "h": 5.7,
      "height": 2.4,
      "angle": 25,
      "furniture": {
        "finish": "steel",
        "fabric": "sand"
      }
    },
    {
      "id": "acreage-112",
      "type": "hard",
      "kind": "shed",
      "x": 136,
      "y": 134,
      "w": 10,
      "h": 8,
      "height": 7,
      "angle": 0
    },
    {
      "id": "acreage-113",
      "type": "plant",
      "species": "p8",
      "x": 13,
      "y": 271,
      "w": 20,
      "h": 20,
      "height": 22,
      "angle": 0
    },
    {
      "id": "acreage-114",
      "type": "plant",
      "species": "p8",
      "x": 12,
      "y": 246,
      "w": 25,
      "h": 25,
      "height": 24,
      "angle": 137.5
    },
    {
      "id": "acreage-115",
      "type": "plant",
      "species": "p8",
      "x": 15,
      "y": 219,
      "w": 28,
      "h": 28,
      "height": 26,
      "angle": 275
    },
    {
      "id": "acreage-116",
      "type": "plant",
      "species": "p8",
      "x": 19,
      "y": 191,
      "w": 31,
      "h": 31,
      "height": 28,
      "angle": 52.5
    },
    {
      "id": "acreage-117",
      "type": "plant",
      "species": "p8",
      "x": 14,
      "y": 164,
      "w": 26,
      "h": 26,
      "height": 25,
      "angle": 190
    },
    {
      "id": "acreage-118",
      "type": "plant",
      "species": "p8",
      "x": 22,
      "y": 137,
      "w": 33,
      "h": 33,
      "height": 28,
      "angle": 327.5
    },
    {
      "id": "acreage-119",
      "type": "plant",
      "species": "p8",
      "x": 13,
      "y": 109,
      "w": 26,
      "h": 26,
      "height": 25,
      "angle": 105
    },
    {
      "id": "acreage-120",
      "type": "plant",
      "species": "p8",
      "x": 25,
      "y": 81,
      "w": 34,
      "h": 34,
      "height": 30,
      "angle": 242.5
    },
    {
      "id": "acreage-121",
      "type": "plant",
      "species": "p8",
      "x": 15,
      "y": 50,
      "w": 25,
      "h": 25,
      "height": 23,
      "angle": 20
    },
    {
      "id": "acreage-122",
      "type": "plant",
      "species": "p8",
      "x": 22,
      "y": 23,
      "w": 31,
      "h": 31,
      "height": 29,
      "angle": 157.5
    },
    {
      "id": "acreage-123",
      "type": "plant",
      "species": "p8",
      "x": 43,
      "y": 117,
      "w": 30,
      "h": 30,
      "height": 27,
      "angle": 295
    },
    {
      "id": "acreage-124",
      "type": "plant",
      "species": "p8",
      "x": 62,
      "y": 87,
      "w": 28,
      "h": 28,
      "height": 26,
      "angle": 72.5
    },
    {
      "id": "acreage-125",
      "type": "plant",
      "species": "p8",
      "x": 47,
      "y": 77,
      "w": 29,
      "h": 29,
      "height": 27,
      "angle": 210
    },
    {
      "id": "acreage-126",
      "type": "plant",
      "species": "p8",
      "x": 72,
      "y": 57,
      "w": 32,
      "h": 32,
      "height": 29,
      "angle": 347.5
    },
    {
      "id": "acreage-127",
      "type": "plant",
      "species": "p8",
      "x": 49,
      "y": 34,
      "w": 26,
      "h": 26,
      "height": 25,
      "angle": 125
    },
    {
      "id": "acreage-128",
      "type": "plant",
      "species": "p8",
      "x": 79,
      "y": 22,
      "w": 29,
      "h": 29,
      "height": 26,
      "angle": 262.5
    },
    {
      "id": "acreage-129",
      "type": "plant",
      "species": "p8",
      "x": 103,
      "y": 29,
      "w": 30,
      "h": 30,
      "height": 29,
      "angle": 40
    },
    {
      "id": "acreage-130",
      "type": "plant",
      "species": "p8",
      "x": 124,
      "y": 17,
      "w": 23,
      "h": 23,
      "height": 23,
      "angle": 177.5
    },
    {
      "id": "acreage-131",
      "type": "plant",
      "species": "p8",
      "x": 137,
      "y": 45,
      "w": 28,
      "h": 28,
      "height": 25,
      "angle": 315
    },
    {
      "id": "acreage-132",
      "type": "plant",
      "species": "p8",
      "x": 110,
      "y": 62,
      "w": 30,
      "h": 30,
      "height": 27,
      "angle": 92.5
    },
    {
      "id": "acreage-133",
      "type": "plant",
      "species": "p8",
      "x": 136,
      "y": 84,
      "w": 27,
      "h": 27,
      "height": 24,
      "angle": 230
    },
    {
      "id": "acreage-134",
      "type": "plant",
      "species": "p8",
      "x": 91,
      "y": 87,
      "w": 26,
      "h": 26,
      "height": 24,
      "angle": 7.5
    },
    {
      "id": "acreage-135",
      "type": "plant",
      "species": "p8",
      "x": 114,
      "y": 110,
      "w": 33,
      "h": 33,
      "height": 30,
      "angle": 145
    },
    {
      "id": "acreage-136",
      "type": "plant",
      "species": "p8",
      "x": 137,
      "y": 118,
      "w": 24,
      "h": 24,
      "height": 24,
      "angle": 282.5
    },
    {
      "id": "acreage-137",
      "type": "plant",
      "species": "p8",
      "x": 109,
      "y": 125,
      "w": 25,
      "h": 25,
      "height": 25,
      "angle": 60
    },
    {
      "id": "acreage-138",
      "type": "plant",
      "species": "p8",
      "x": 119,
      "y": 145,
      "w": 29,
      "h": 29,
      "height": 27,
      "angle": 197.5
    },
    {
      "id": "acreage-139",
      "type": "plant",
      "species": "p8",
      "x": 137,
      "y": 160,
      "w": 25,
      "h": 25,
      "height": 23,
      "angle": 335
    },
    {
      "id": "acreage-140",
      "type": "plant",
      "species": "p8",
      "x": 121,
      "y": 178,
      "w": 27,
      "h": 27,
      "height": 25,
      "angle": 112.5
    },
    {
      "id": "acreage-141",
      "type": "plant",
      "species": "p8",
      "x": 137,
      "y": 201,
      "w": 26,
      "h": 26,
      "height": 24,
      "angle": 250
    },
    {
      "id": "acreage-142",
      "type": "plant",
      "species": "p8",
      "x": 100,
      "y": 225,
      "w": 35,
      "h": 35,
      "height": 26,
      "angle": 27.5,
      "treeForm": "leaningSpread"
    },
    {
      "id": "acreage-143",
      "type": "plant",
      "species": "p8",
      "x": 125,
      "y": 249,
      "w": 31,
      "h": 31,
      "height": 29,
      "angle": 165
    },
    {
      "id": "acreage-144",
      "type": "plant",
      "species": "p8",
      "x": 137,
      "y": 268,
      "w": 25,
      "h": 25,
      "height": 24,
      "angle": 302.5
    },
    {
      "id": "acreage-145",
      "type": "plant",
      "species": "p8",
      "x": 17,
      "y": 150,
      "w": 17,
      "h": 17,
      "height": 19,
      "angle": 80
    },
    {
      "id": "acreage-146",
      "type": "plant",
      "species": "p8",
      "x": 37,
      "y": 132,
      "w": 20,
      "h": 20,
      "height": 20,
      "angle": 217.5
    },
    {
      "id": "acreage-147",
      "type": "plant",
      "species": "p8",
      "x": 98,
      "y": 109,
      "w": 42,
      "h": 42,
      "height": 25,
      "angle": 65,
      "treeForm": "leaningSpread"
    },
    {
      "id": "acreage-148",
      "type": "plant",
      "species": "p8",
      "x": 105,
      "y": 98,
      "w": 19,
      "h": 19,
      "height": 20,
      "angle": 132.5
    },
    {
      "id": "acreage-149",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 28,
      "y": 222,
      "w": 11,
      "h": 11,
      "height": 10,
      "angle": 137.5
    },
    {
      "id": "acreage-150",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 32,
      "y": 235,
      "w": 9,
      "h": 9,
      "height": 9,
      "angle": 275
    },
    {
      "id": "acreage-151",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 121,
      "y": 194,
      "w": 12,
      "h": 12,
      "height": 13,
      "angle": 52.5
    },
    {
      "id": "acreage-152",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 132,
      "y": 173,
      "w": 12,
      "h": 12,
      "height": 15,
      "angle": 190
    },
    {
      "id": "acreage-153",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 132,
      "y": 151,
      "w": 11,
      "h": 11,
      "height": 12,
      "angle": 327.5
    },
    {
      "id": "acreage-154",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 139,
      "y": 209,
      "w": 12,
      "h": 12,
      "height": 13,
      "angle": 105
    },
    {
      "id": "acreage-155",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 54,
      "y": 117,
      "w": 16,
      "h": 16,
      "height": 16,
      "angle": 242.5,
      "treeForm": "lowBranched"
    },
    {
      "id": "acreage-156",
      "type": "hard",
      "kind": "hogpanel",
      "x": 101.25,
      "y": 158,
      "w": 0.5,
      "h": 0.3,
      "height": 4,
      "angle": 0,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-157",
      "type": "hard",
      "kind": "hogpanel",
      "x": 105.75,
      "y": 158,
      "w": 0.5,
      "h": 0.3,
      "height": 4,
      "angle": 0,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-158",
      "type": "hard",
      "kind": "hogpanel",
      "x": 106,
      "y": 124,
      "w": 68,
      "h": 0.3,
      "height": 4,
      "angle": -90,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-159",
      "type": "hard",
      "kind": "hogpanel",
      "x": 100.5,
      "y": 90,
      "w": 11,
      "h": 0.3,
      "height": 4,
      "angle": 180,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-160",
      "type": "hard",
      "kind": "hogpanel",
      "x": 68,
      "y": 90,
      "w": 46,
      "h": 0.3,
      "height": 4,
      "angle": 180,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-161",
      "type": "hard",
      "kind": "hogpanel",
      "x": 45,
      "y": 124,
      "w": 68,
      "h": 0.3,
      "height": 4,
      "angle": 90,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-162",
      "type": "hard",
      "kind": "hogpanel",
      "x": 47,
      "y": 158,
      "w": 4,
      "h": 0.3,
      "height": 4,
      "angle": 0,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "mixed"
      }
    },
    {
      "id": "acreage-163",
      "type": "hard",
      "kind": "hogpanel",
      "x": 103.5,
      "y": 158,
      "w": 4,
      "h": 0.35,
      "height": 4,
      "angle": 0,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "wood",
        "gate": true
      }
    },
    {
      "id": "acreage-164",
      "type": "hard",
      "kind": "hogpanel",
      "x": 93,
      "y": 90,
      "w": 4,
      "h": 0.35,
      "height": 4,
      "angle": 0,
      "fence": {
        "spacing": 8,
        "rails": 8,
        "wildness": 0,
        "postMaterial": "wood",
        "gate": true
      }
    },
    {
      "id": "acreage-165",
      "type": "hard",
      "kind": "boxtrellis",
      "x": 93,
      "y": 88.5,
      "w": 5,
      "h": 3,
      "height": 6.25,
      "angle": 0
    },
    {
      "id": "acreage-166",
      "type": "hard",
      "kind": "acunit",
      "x": 48.6,
      "y": 155.7,
      "w": 2.8,
      "h": 2.8,
      "height": 2.9,
      "angle": 0
    },
    {
      "id": "acreage-167",
      "type": "hard",
      "kind": "utilitylid",
      "x": 59.3,
      "y": 145,
      "w": 2.1,
      "h": 2.1,
      "height": 0.12,
      "angle": 0
    },
    {
      "id": "acreage-168",
      "type": "hard",
      "kind": "utilitycontrol",
      "x": 61.5,
      "y": 145,
      "w": 1.15,
      "h": 0.7,
      "height": 3,
      "angle": 0
    },
    {
      "id": "acreage-169",
      "type": "hard",
      "kind": "gardenpot",
      "x": 96.4,
      "y": 93.5,
      "w": 2.4,
      "h": 2.4,
      "height": 2.2,
      "angle": 0,
      "furniture": {
        "finish": "terracotta"
      }
    },
    {
      "id": "acreage-170",
      "type": "hard",
      "kind": "gardenpot",
      "x": 99.1,
      "y": 93.4,
      "w": 2.2,
      "h": 2.2,
      "height": 1.9,
      "angle": 0,
      "furniture": {
        "finish": "charcoal"
      }
    },
    {
      "id": "acreage-171",
      "type": "hard",
      "kind": "gardenpot",
      "x": 60.3,
      "y": 118.7,
      "w": 2.1,
      "h": 2.1,
      "height": 1.8,
      "angle": 0,
      "furniture": {
        "finish": "steel"
      }
    },
    {
      "id": "acreage-172",
      "type": "hard",
      "kind": "gardenpot",
      "x": 61.9,
      "y": 118.2,
      "w": 2.3,
      "h": 2.3,
      "height": 2,
      "angle": 0,
      "furniture": {
        "finish": "limestone"
      }
    },
    {
      "id": "acreage-173",
      "type": "plant",
      "species": "tz-malvaviscus-arboreus-var-drummondii",
      "x": 104,
      "y": 150,
      "w": 3,
      "h": 3,
      "height": 3.4,
      "angle": 40
    },
    {
      "id": "acreage-174",
      "type": "plant",
      "species": "tz-malvaviscus-arboreus-var-drummondii",
      "x": 104,
      "y": 143,
      "w": 3.2,
      "h": 3.2,
      "height": 3.5,
      "angle": 100
    },
    {
      "id": "acreage-175",
      "type": "plant",
      "species": "tz-ageratina-havanensis",
      "x": 100,
      "y": 113,
      "w": 3.6,
      "h": 3.6,
      "height": 3,
      "angle": 40
    },
    {
      "id": "acreage-176",
      "type": "plant",
      "species": "tz-ageratina-havanensis",
      "x": 55,
      "y": 121,
      "w": 3.5,
      "h": 3.5,
      "height": 2.5,
      "angle": 110
    },
    {
      "id": "acreage-177",
      "type": "hard",
      "kind": "dormantstems",
      "x": 98,
      "y": 115,
      "w": 4,
      "h": 3,
      "height": 2.2,
      "angle": 20,
      "ecoObject": {
        "density": 24,
        "seedheads": true
      }
    },
    {
      "id": "acreage-178",
      "type": "hard",
      "kind": "dormantstems",
      "x": 94,
      "y": 117,
      "w": 3.5,
      "h": 3,
      "height": 2.4,
      "angle": 70,
      "ecoObject": {
        "density": 24,
        "seedheads": true
      }
    },
    {
      "id": "acreage-179",
      "type": "hard",
      "kind": "dormantstems",
      "x": 53,
      "y": 120,
      "w": 3,
      "h": 2.5,
      "height": 2.8,
      "angle": 12,
      "ecoObject": {
        "density": 24,
        "seedheads": true
      }
    },
    {
      "id": "acreage-180",
      "type": "hard",
      "kind": "dormantstems",
      "x": 59,
      "y": 124,
      "w": 3,
      "h": 2.3,
      "height": 2.1,
      "angle": 58,
      "ecoObject": {
        "density": 24,
        "seedheads": true
      }
    },
    {
      "id": "acreage-181",
      "type": "hard",
      "kind": "vinepatch",
      "x": 104.9,
      "y": 145,
      "w": 4.5,
      "h": 0.8,
      "height": 3.1,
      "angle": 90,
      "ecoObject": {
        "density": 26
      }
    },
    {
      "id": "acreage-182",
      "type": "hard",
      "kind": "vinepatch",
      "x": 104.9,
      "y": 112,
      "w": 4.1,
      "h": 0.9,
      "height": 2.6,
      "angle": 90,
      "ecoObject": {
        "density": 19
      }
    },
    {
      "id": "acreage-183",
      "type": "hard",
      "kind": "vinepatch",
      "x": 83,
      "y": 91,
      "w": 5.5,
      "h": 0.8,
      "height": 3.4,
      "angle": 0,
      "ecoObject": {
        "density": 32
      }
    },
    {
      "id": "acreage-184",
      "type": "hard",
      "kind": "vinepatch",
      "x": 47,
      "y": 117,
      "w": 5.2,
      "h": 0.9,
      "height": 2.8,
      "angle": 90,
      "ecoObject": {
        "density": 24
      }
    },
    {
      "id": "acreage-185",
      "type": "hard",
      "kind": "grassclump",
      "x": 88,
      "y": 114,
      "w": 2.5,
      "h": 2.2,
      "height": 1.8,
      "angle": 18,
      "ecoObject": {
        "density": 30
      }
    },
    {
      "id": "acreage-186",
      "type": "hard",
      "kind": "grassclump",
      "x": 91,
      "y": 120,
      "w": 3.2,
      "h": 2.5,
      "height": 2.6,
      "angle": 45,
      "ecoObject": {
        "density": 38
      }
    },
    {
      "id": "acreage-187",
      "type": "hard",
      "kind": "grassclump",
      "x": 55,
      "y": 111,
      "w": 2.8,
      "h": 2.4,
      "height": 2.2,
      "angle": 65,
      "ecoObject": {
        "density": 34
      }
    },
    {
      "id": "acreage-188",
      "type": "hard",
      "kind": "grassclump",
      "x": 60,
      "y": 123,
      "w": 2.4,
      "h": 1.9,
      "height": 1.7,
      "angle": 12,
      "ecoObject": {
        "density": 27
      }
    },
    {
      "id": "acreage-189",
      "type": "hard",
      "kind": "grassclump",
      "x": 51,
      "y": 135,
      "w": 2.2,
      "h": 1.8,
      "height": 1.9,
      "angle": 30,
      "ecoObject": {
        "density": 28
      }
    },
    {
      "id": "acreage-190",
      "type": "hard",
      "kind": "grassclump",
      "x": 97.7,
      "y": 100,
      "w": 2.7,
      "h": 2,
      "height": 2.1,
      "angle": 95,
      "ecoObject": {
        "density": 32
      }
    },
    {
      "id": "acreage-191",
      "type": "plant",
      "species": "tz-ilex-vomitoria",
      "x": 72,
      "y": 239,
      "w": 13,
      "h": 10,
      "height": 18.5,
      "angle": 0
    },
    {
      "id": "acreage-192",
      "type": "plant",
      "species": "tz-quercus-muehlenbergii",
      "x": 90,
      "y": 257,
      "w": 6,
      "h": 45,
      "height": 8,
      "angle": 0,
      "treeForm": "leaningSpread"
    },
    {
      "id": "acreage-193",
      "type": "plant",
      "species": "tz-aesculus-pavia",
      "x": 67,
      "y": 240,
      "w": 4,
      "h": 12.5,
      "height": 6,
      "angle": 0
    },
    {
      "id": "acreage-194",
      "type": "plant",
      "species": "tz-aesculus-pavia",
      "x": 21,
      "y": 212,
      "w": 12.5,
      "h": 12.5,
      "height": 16,
      "angle": 0
    },
    {
      "id": "acreage-195",
      "type": "plant",
      "species": "tz-aesculus-pavia",
      "x": 26,
      "y": 223,
      "w": 12.5,
      "h": 12.5,
      "height": 16,
      "angle": 0
    },
    {
      "id": "acreage-196",
      "type": "hard",
      "kind": "buriedslab",
      "x": 71,
      "y": 135,
      "w": 4.6,
      "h": 3.2,
      "height": 0.18,
      "angle": 24,
      "stone": {
        "material": "limestone",
        "burial": 51
      }
    },
    {
      "id": "acreage-197",
      "type": "hard",
      "kind": "buriedslab",
      "x": 78,
      "y": 135,
      "w": 5,
      "h": 3.5,
      "height": 0.9,
      "angle": 0
    },
    {
      "id": "acreage-198",
      "type": "hard",
      "kind": "firepit",
      "x": 75,
      "y": 138,
      "w": 4.5,
      "h": 4.5,
      "height": 1.7,
      "angle": 0
    },
    {
      "id": "acreage-199",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 47.5,
      "y": 135.5,
      "w": 9.055385138137417,
      "h": 1,
      "height": 0.65,
      "angle": -83.6598082540901
    },
    {
      "id": "acreage-200",
      "type": "plant",
      "species": "tz-conoclinium-coelestinum",
      "x": 106,
      "y": 156,
      "w": 2.5,
      "h": 2.5,
      "height": 2,
      "angle": 0
    },
    {
      "id": "acreage-201",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 89.5,
      "y": 141,
      "w": 13,
      "h": 1,
      "height": 0.65,
      "angle": 0
    },
    {
      "id": "acreage-202",
      "type": "hard",
      "kind": "buriedslab",
      "x": 98,
      "y": 145,
      "w": 5,
      "h": 3.5,
      "height": 0.9,
      "angle": 90
    },
    {
      "id": "acreage-203",
      "type": "hard",
      "kind": "buriedslab",
      "x": 97,
      "y": 142,
      "w": 5,
      "h": 3.5,
      "height": 0.9,
      "angle": 0
    },
    {
      "id": "acreage-204",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 67,
      "y": 140.5,
      "w": 3,
      "h": 0.65,
      "height": 0.42,
      "angle": -90
    },
    {
      "id": "acreage-205",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 62,
      "y": 139,
      "w": 10,
      "h": 0.65,
      "height": 0.42,
      "angle": 180
    },
    {
      "id": "acreage-206",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 57,
      "y": 144,
      "w": 8,
      "h": 0.65,
      "height": 0.42,
      "angle": 90
    },
    {
      "id": "acreage-207",
      "type": "bed",
      "points": [
        [
          106.14692468872666,
          170.6384638410381
        ],
        [
          106.77192468872666,
          170.2009638410381
        ],
        [
          108.02192468872666,
          169.3259638410381
        ],
        [
          109.89692468872666,
          168.0134638410381
        ],
        [
          112.47906684973707,
          166.2059643283308
        ],
        [
          114.88451994587602,
          164.13460193998893
        ],
        [
          117.03000542833934,
          161.85502361487164
        ],
        [
          118.90967999711906,
          159.37116793469843
        ],
        [
          120.51491623606772,
          156.69577420311734
        ],
        [
          121.78991048702282,
          154.01157578005396
        ],
        [
          122.73836838192493,
          151.30169608033367
        ],
        [
          123.35295522360352,
          148.57019900620656
        ],
        [
          123.61976043762657,
          145.9021468659761
        ],
        [
          123.75,
          143.4275951808809
        ],
        [
          123.75,
          141.0662272681472
        ],
        [
          123.61769524836174,
          138.81704649029686
        ],
        [
          123.35632862998156,
          136.72611354325542
        ],
        [
          123.03629044307307,
          134.61386150965933
        ],
        [
          122.65311796085372,
          132.442550777083
        ],
        [
          122.20698913978536,
          130.21190667174125
        ],
        [
          121.7167009903365,
          128.0056099992214
        ],
        [
          121.36051916794077,
          125.69042815364911
        ],
        [
          121.12078328404098,
          123.17320137270139
        ],
        [
          121,
          120.45557748177917
        ],
        [
          121,
          117.54442251822083
        ],
        [
          121.12078328404098,
          114.82679862729861
        ],
        [
          121.36051916794077,
          112.30957184635089
        ],
        [
          121.7167009903365,
          109.9943900007786
        ],
        [
          122.1982160909815,
          107.8275720478761
        ],
        [
          122.6883362001195,
          105.8058265976819
        ],
        [
          123.1753958079084,
          103.97935306847351
        ],
        [
          123.6580229328736,
          102.35048652171594
        ],
        [
          124.16595216579755,
          100.82669882294412
        ],
        [
          124.63222753359169,
          99.09481888542301
        ],
        [
          125.02773326380915,
          97.24912547774152
        ],
        [
          125.35449521800032,
          95.28855375259445
        ],
        [
          125.625,
          93.1245154965971
        ],
        [
          125.625,
          90.98286437626905
        ],
        [
          125.33270676516352,
          88.93681173241374
        ],
        [
          124.73787943949452,
          87.00362292398945
        ],
        [
          123.91385438199983,
          85.35557280900008
        ],
        [
          123.35135438199983,
          84.23057280900008
        ],
        [
          122.97635438199983,
          83.48057280900008
        ],
        [
          122.78885438199983,
          83.10557280900008
        ],
        [
          119.21114561800017,
          84.89442719099992
        ],
        [
          119.39864561800017,
          85.26942719099992
        ],
        [
          119.77364561800017,
          86.01942719099992
        ],
        [
          120.33614561800017,
          87.14442719099992
        ],
        [
          121.01212056050548,
          88.49637707601055
        ],
        [
          121.41729323483648,
          89.81318826758626
        ],
        [
          121.625,
          91.26713562373095
        ],
        [
          121.625,
          92.8754845034029
        ],
        [
          121.39550478199968,
          94.71144624740555
        ],
        [
          121.09726673619085,
          96.50087452225848
        ],
        [
          120.74277246640831,
          98.15518111457699
        ],
        [
          120.33404783420245,
          99.67330117705588
        ],
        [
          119.8419770671264,
          101.14951347828406
        ],
        [
          119.3246041920916,
          102.89564693152649
        ],
        [
          118.8116637998805,
          104.8191734023181
        ],
        [
          118.3017839090185,
          106.9224279521239
        ],
        [
          117.7832990096635,
          109.2556099992214
        ],
        [
          117.38948083205923,
          111.81542815364911
        ],
        [
          117.12921671595902,
          114.54820137270139
        ],
        [
          117,
          117.45557748177917
        ],
        [
          117,
          120.54442251822083
        ],
        [
          117.12921671595902,
          123.45179862729861
        ],
        [
          117.38948083205923,
          126.18457184635089
        ],
        [
          117.7832990096635,
          128.7443900007786
        ],
        [
          118.29301086021464,
          131.03809332825875
        ],
        [
          118.72188203914628,
          133.182449222917
        ],
        [
          119.08870955692693,
          135.26113849034067
        ],
        [
          119.39367137001844,
          137.27388645674458
        ],
        [
          119.63230475163826,
          139.18295350970314
        ],
        [
          119.75,
          141.1837727318528
        ],
        [
          119.75,
          143.3224048191191
        ],
        [
          119.63023956237343,
          145.5978531340239
        ],
        [
          119.39704477639648,
          147.92980099379344
        ],
        [
          118.88663161807507,
          150.19830391966633
        ],
        [
          118.08508951297718,
          152.48842421994604
        ],
        [
          116.98508376393228,
          154.80422579688266
        ],
        [
          115.59032000288094,
          157.12883206530157
        ],
        [
          113.96999457166066,
          159.26997638512836
        ],
        [
          112.11548005412398,
          161.24039806001107
        ],
        [
          110.02093315026293,
          163.0440356716692
        ],
        [
          107.60307531127334,
          164.7365361589619
        ],
        [
          105.72807531127334,
          166.0490361589619
        ],
        [
          104.47807531127334,
          166.9240361589619
        ],
        [
          103.85307531127334,
          167.3615361589619
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-208",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 123.53125,
      "y": 128.40625,
      "w": 9.235207767018563,
      "h": 1,
      "height": 0.65,
      "angle": -95.82634202955579,
      "wallGroup": "acreage-208",
      "wallPath": {
        "points": [
          [
            124,
            133
          ],
          [
            123,
            125
          ],
          [
            123,
            116
          ],
          [
            125,
            104
          ],
          [
            127,
            96
          ],
          [
            129,
            90
          ],
          [
            125,
            82
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-209",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 123.03125,
      "y": 121.59375,
      "w": 4.437940119019183,
      "h": 1,
      "height": 0.65,
      "angle": -90.80692945510239,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-210",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 123.1875,
      "y": 116.84375,
      "w": 5.076369889005331,
      "h": 1,
      "height": 0.65,
      "angle": -85.76360520094116,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-211",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 124.3125,
      "y": 108.78125,
      "w": 11.220273225282886,
      "h": 1,
      "height": 0.65,
      "angle": -80.38027220030115,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-212",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 126,
      "y": 100.1875,
      "w": 6.30599912781472,
      "h": 1,
      "height": 0.65,
      "angle": -76.23921488820876,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-213",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 127.5,
      "y": 94.6875,
      "w": 5.100551440775792,
      "h": 1,
      "height": 0.65,
      "angle": -72.89727103094764,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-214",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 128.3125,
      "y": 91.4375,
      "w": 1.6298006013006623,
      "h": 1,
      "height": 0.65,
      "angle": -85.60129464500447,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-215",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 128.25,
      "y": 89.75,
      "w": 1.7677669529663689,
      "h": 1,
      "height": 0.65,
      "angle": -98.130102354156,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-216",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 127.8125,
      "y": 87.9375,
      "w": 1.9764235376052373,
      "h": 1,
      "height": 0.65,
      "angle": -108.43494882292202,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-217",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 126.25,
      "y": 84.5,
      "w": 5.5901699437494745,
      "h": 1,
      "height": 0.65,
      "angle": -116.56505117707799,
      "wallGroup": "acreage-208"
    },
    {
      "id": "acreage-218",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 115,
      "y": 123.5,
      "w": 13,
      "h": 1,
      "height": 0.65,
      "angle": -90,
      "wallGroup": "acreage-218",
      "wallPath": {
        "points": [
          [
            115,
            130
          ],
          [
            115,
            122
          ],
          [
            115,
            114
          ],
          [
            117,
            102
          ],
          [
            120,
            93
          ],
          [
            120,
            87
          ],
          [
            116,
            84
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-219",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 115.1875,
      "y": 114.625,
      "w": 4.7647796381364795,
      "h": 1,
      "height": 0.65,
      "angle": -85.48601154199875,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-220",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 116.09375,
      "y": 107.96875,
      "w": 8.682327596906259,
      "h": 1,
      "height": 0.65,
      "angle": -80.46987216740006,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-221",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 118.125,
      "y": 99,
      "w": 9.735566239310378,
      "h": 1,
      "height": 0.65,
      "angle": -74.35775354279127,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-222",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 119.71875,
      "y": 92.53125,
      "w": 3.6066345115633776,
      "h": 1,
      "height": 0.65,
      "angle": -81.02737338510362,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-223",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 120,
      "y": 90,
      "w": 1.5,
      "h": 1,
      "height": 0.65,
      "angle": -90,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-224",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 119.875,
      "y": 88.59375,
      "w": 1.336097395401997,
      "h": 1,
      "height": 0.65,
      "angle": -100.7842978675626,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-225",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 119.5,
      "y": 87.375,
      "w": 1.231107225224513,
      "h": 1,
      "height": 0.65,
      "angle": -113.96248897457818,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-226",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 118.875,
      "y": 86.34375,
      "w": 1.200585794518659,
      "h": 1,
      "height": 0.65,
      "angle": -128.6598082540901,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-227",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 117.25,
      "y": 84.9375,
      "w": 3.125,
      "h": 1,
      "height": 0.65,
      "angle": -143.13010235415598,
      "wallGroup": "acreage-218"
    },
    {
      "id": "acreage-228",
      "type": "bed",
      "points": [
        [
          91.05971499970934,
          90.51492874992734
        ],
        [
          90.99721499970934,
          90.76492874992734
        ],
        [
          90.87221499970934,
          91.26492874992734
        ],
        [
          90.68471499970934,
          92.01492874992734
        ],
        [
          90.51531813700166,
          92.69251620075806
        ],
        [
          90.12346415159583,
          93.29810872365799
        ],
        [
          89.2442659589626,
          94.17730691629122
        ],
        [
          87.86255057864399,
          95.22741060533336
        ],
        [
          85.85305385101425,
          96.48334606010194
        ],
        [
          83.98633218963353,
          97.93524068562029
        ],
        [
          82.41781042273081,
          99.503762452523
        ],
        [
          81.1636443044825,
          101.20057543603542
        ],
        [
          80.29894229573016,
          102.92997945354011
        ],
        [
          79.61257273702238,
          104.64590335030955
        ],
        [
          79.06495263765987,
          106.42566867323771
        ],
        [
          78.65596353342477,
          108.26611964229562
        ],
        [
          78.37989377770651,
          110.19860793232345
        ],
        [
          78.31020306202424,
          112.21963868710941
        ],
        [
          78.44814341110684,
          114.28874392334852
        ],
        [
          78.78907112579512,
          116.40249575441578
        ],
        [
          79.34552022584616,
          118.62829215461996
        ],
        [
          80.21300981700215,
          120.72472533324692
        ],
        [
          81.3828752635941,
          122.62575668395885
        ],
        [
          82.84620977203132,
          124.30859136866165
        ],
        [
          84.55170575004264,
          125.72983801700443
        ],
        [
          86.24420276314278,
          126.85816935907118
        ],
        [
          87.98270277567478,
          127.72741936533718
        ],
        [
          89.76641441992292,
          128.32198991341988
        ],
        [
          91.42120202538929,
          128.59778784766428
        ],
        [
          92.54620202538929,
          128.78528784766428
        ],
        [
          93.29620202538929,
          128.91028784766428
        ],
        [
          93.67120202538929,
          128.97278784766428
        ],
        [
          94.32879797461071,
          125.02721215233571
        ],
        [
          93.95379797461071,
          124.96471215233571
        ],
        [
          93.20379797461071,
          124.83971215233571
        ],
        [
          92.07879797461071,
          124.65221215233571
        ],
        [
          90.73358558007708,
          124.4280100865801
        ],
        [
          89.51729722432522,
          124.02258063466282
        ],
        [
          88.25579723685722,
          123.39183064092882
        ],
        [
          86.94829424995736,
          122.52016198299557
        ],
        [
          85.65379022796868,
          121.44140863133835
        ],
        [
          84.6171247364059,
          120.24924331604115
        ],
        [
          83.78699018299785,
          118.90027466675308
        ],
        [
          83.15447977415384,
          117.37170784538004
        ],
        [
          82.71092887420488,
          115.59750424558422
        ],
        [
          82.42685658889316,
          113.83625607665148
        ],
        [
          82.31479693797576,
          112.15536131289059
        ],
        [
          82.37010622229349,
          110.55139206767655
        ],
        [
          82.59403646657523,
          108.98388035770438
        ],
        [
          82.93504736234013,
          107.44933132676229
        ],
        [
          83.38742726297762,
          105.97909664969045
        ],
        [
          83.95105770426984,
          104.57002054645989
        ],
        [
          84.5863556955175,
          103.29942456396458
        ],
        [
          85.45718957726919,
          102.121237547477
        ],
        [
          86.63866781036647,
          100.93975931437971
        ],
        [
          88.14694614898575,
          99.76665393989806
        ],
        [
          90.13744942135601,
          98.52258939466664
        ],
        [
          91.8807340410374,
          97.19769308370878
        ],
        [
          93.25153584840417,
          95.82689127634201
        ],
        [
          94.23468186299834,
          94.30748379924194
        ],
        [
          94.56528500029066,
          92.98507125007266
        ],
        [
          94.75278500029066,
          92.23507125007266
        ],
        [
          94.87778500029066,
          91.73507125007266
        ],
        [
          94.94028500029066,
          91.48507125007266
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-229",
      "type": "bed",
      "points": [
        [
          80.10940039245045,
          140.6641005886757
        ],
        [
          80.67190039245045,
          140.2891005886757
        ],
        [
          81.79690039245045,
          139.5391005886757
        ],
        [
          83.48440039245045,
          138.4141005886757
        ],
        [
          85.7516133842673,
          136.9026252607978
        ],
        [
          87.85082466797779,
          135.43953860851474
        ],
        [
          89.76804554174208,
          134.0335766344209
        ],
        [
          91.50448105147441,
          132.68301568240688
        ],
        [
          93.03036879932895,
          131.41144255919474
        ],
        [
          94.15536879932895,
          130.47394255919474
        ],
        [
          94.90536879932895,
          129.84894255919474
        ],
        [
          95.28036879932895,
          129.53644255919474
        ],
        [
          92.71963120067105,
          126.46355744080525
        ],
        [
          92.34463120067105,
          126.77605744080525
        ],
        [
          91.59463120067105,
          127.40105744080525
        ],
        [
          90.46963120067105,
          128.33855744080526
        ],
        [
          88.99551894852559,
          129.56698431759312
        ],
        [
          87.35695445825792,
          130.8414233655791
        ],
        [
          85.52417533202221,
          132.18546139148526
        ],
        [
          83.4983866157327,
          133.5973747392022
        ],
        [
          81.26559960754955,
          135.0858994113243
        ],
        [
          79.57809960754955,
          136.2108994113243
        ],
        [
          78.45309960754955,
          136.9608994113243
        ],
        [
          77.89059960754955,
          137.3358994113243
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-230",
      "type": "bed",
      "points": [
        [
          50.536442559194754,
          137.28036879932895
        ],
        [
          50.848942559194754,
          136.90536879932895
        ],
        [
          51.473942559194754,
          136.15536879932895
        ],
        [
          52.411442559194754,
          135.03036879932895
        ],
        [
          53.53792282987691,
          133.67859247451037
        ],
        [
          54.957794291491915,
          132.5216601724537
        ],
        [
          56.84968368903579,
          131.40878405625142
        ],
        [
          59.2197376917731,
          130.36827254285456
        ],
        [
          61.97653918154225,
          129.4493387129315
        ],
        [
          64.35834198956287,
          129.07041553892822
        ],
        [
          66.40258944797043,
          129.1726279118486
        ],
        [
          68.16350354003177,
          129.71068499553402
        ],
        [
          69.84574383307094,
          130.7620851786835
        ],
        [
          71.12141799841277,
          131.77199389291243
        ],
        [
          71.81332508768409,
          132.55038936834268
        ],
        [
          72,
          132.947073557014
        ],
        [
          72,
          133.5
        ],
        [
          72,
          134.25
        ],
        [
          72,
          134.75
        ],
        [
          72,
          135
        ],
        [
          76,
          135
        ],
        [
          76,
          134.75
        ],
        [
          76,
          134.25
        ],
        [
          76,
          133.5
        ],
        [
          76,
          132.052926442986
        ],
        [
          75.18667491231591,
          130.32461063165732
        ],
        [
          73.87858200158723,
          128.85300610708757
        ],
        [
          72.15425616692906,
          127.48791482131651
        ],
        [
          69.83649645996823,
          126.03931500446599
        ],
        [
          67.09741055202957,
          125.2023720881514
        ],
        [
          64.14165801043713,
          125.05458446107178
        ],
        [
          61.02346081845775,
          125.5506612870685
        ],
        [
          57.7802623082269,
          126.63172745714544
        ],
        [
          55.02531631096421,
          127.84121594374858
        ],
        [
          52.667205708508085,
          129.2283398275463
        ],
        [
          50.71207717012309,
          130.82140752548963
        ],
        [
          49.338557440805246,
          132.46963120067105
        ],
        [
          48.401057440805246,
          133.59463120067105
        ],
        [
          47.776057440805246,
          134.34463120067105
        ],
        [
          47.463557440805246,
          134.71963120067105
        ]
      ],
      "material": "arboristchips",
      "walkway": true,
      "smooth": false
    },
    {
      "id": "acreage-231",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 72.65625,
      "y": 194.84375,
      "w": 1.8221724671391564,
      "h": 1,
      "height": 0.65,
      "angle": 112.16634582208246,
      "wallGroup": "acreage-231",
      "wallPath": {
        "points": [
          [
            73,
            194
          ],
          [
            72,
            196
          ],
          [
            74,
            197
          ],
          [
            79,
            197
          ],
          [
            84,
            195
          ],
          [
            90,
            194
          ],
          [
            97,
            193
          ],
          [
            102,
            192
          ],
          [
            103,
            188
          ],
          [
            103,
            184
          ],
          [
            103,
            180
          ],
          [
            102,
            180
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-232",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 72.53125,
      "y": 196.03125,
      "w": 0.8149003006503311,
      "h": 1,
      "height": 0.65,
      "angle": 57.528807709151515,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-233",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 73.78125,
      "y": 196.65625,
      "w": 2.1378289220608835,
      "h": 1,
      "height": 0.65,
      "angle": 15.255118703057777,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-234",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 75.96875,
      "y": 196.96875,
      "w": 2.313344440415219,
      "h": 1,
      "height": 0.65,
      "angle": 1.548157698977968,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-235",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 78.375,
      "y": 196.8125,
      "w": 2.5279685520195856,
      "h": 1,
      "height": 0.65,
      "angle": -8.530765609948133,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-236",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 81.53125,
      "y": 195.96875,
      "w": 4.032097779072328,
      "h": 1,
      "height": 0.65,
      "angle": -18.99665415548856,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-237",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 84.84375,
      "y": 194.96875,
      "w": 2.8953087054751174,
      "h": 1,
      "height": 0.65,
      "angle": -13.736268305622572,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-238",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 91.875,
      "y": 193.75,
      "w": 11.385297536735699,
      "h": 1,
      "height": 0.65,
      "angle": -8.841814560191672,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-239",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 98.8125,
      "y": 192.625,
      "w": 2.672194790803994,
      "h": 1,
      "height": 0.65,
      "angle": -10.784297867562598,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-240",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 100.625,
      "y": 192.15625,
      "w": 1.0915155747858112,
      "h": 1,
      "height": 0.65,
      "angle": -23.62937773065682,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-241",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 101.5,
      "y": 191.625,
      "w": 0.976281209488332,
      "h": 1,
      "height": 0.65,
      "angle": -39.80557109226519,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-242",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 102.125,
      "y": 190.90625,
      "w": 0.9540210951546093,
      "h": 1,
      "height": 0.65,
      "angle": -58.392497753751094,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-243",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 102.65625,
      "y": 189,
      "w": 3.052278861768695,
      "h": 1,
      "height": 0.65,
      "angle": -79.38034472384487,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-244",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 102.9375,
      "y": 184.125,
      "w": 6.75,
      "h": 1,
      "height": 0.65,
      "angle": -90,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-245",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 102.78125,
      "y": 180.375,
      "w": 0.8125,
      "h": 1,
      "height": 0.65,
      "angle": -112.61986494804043,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-246",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 102.3125,
      "y": 180,
      "w": 0.625,
      "h": 1,
      "height": 0.65,
      "angle": 180,
      "wallGroup": "acreage-231"
    },
    {
      "id": "acreage-247",
      "type": "hard",
      "kind": "woodfence",
      "x": 47,
      "y": 190,
      "w": 4,
      "h": 0.35,
      "height": 6,
      "angle": 180
    },
    {
      "id": "acreage-248",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 52.6875,
      "y": 100.8125,
      "w": 4.419417382415922,
      "h": 1,
      "height": 0.65,
      "angle": -98.130102354156,
      "wallGroup": "acreage-248",
      "wallPath": {
        "points": [
          [
            53,
            103
          ],
          [
            52,
            96
          ],
          [
            55,
            94
          ],
          [
            62,
            93
          ],
          [
            70,
            92
          ],
          [
            75,
            92
          ],
          [
            80,
            93
          ],
          [
            84,
            93
          ],
          [
            89,
            93
          ],
          [
            90,
            91
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-249",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 52.375,
      "y": 97.90625,
      "w": 1.4375,
      "h": 1,
      "height": 0.65,
      "angle": -90,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-250",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 52.5,
      "y": 96.625,
      "w": 1.152443057161611,
      "h": 1,
      "height": 0.65,
      "angle": -77.47119229084849,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-251",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 52.875,
      "y": 95.65625,
      "w": 0.9540210951546093,
      "h": 1,
      "height": 0.65,
      "angle": -58.392497753751094,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-252",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 54,
      "y": 94.78125,
      "w": 1.9852975217835738,
      "h": 1,
      "height": 0.65,
      "angle": -28.178590109959174,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-253",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 56.25,
      "y": 93.96875,
      "w": 2.834635117612142,
      "h": 1,
      "height": 0.65,
      "angle": -14.036243467926477,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-254",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 59.40625,
      "y": 93.375,
      "w": 3.59741660778954,
      "h": 1,
      "height": 0.65,
      "angle": -7.989326766396897,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-255",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 64.09375,
      "y": 92.75,
      "w": 5.860687353032918,
      "h": 1,
      "height": 0.65,
      "angle": -7.3523793598923595,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-256",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 69.4375,
      "y": 92.1875,
      "w": 4.889401803901986,
      "h": 1,
      "height": 0.65,
      "angle": -4.398705354995532,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-257",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 73.75,
      "y": 92.09375,
      "w": 3.7546845739688974,
      "h": 1,
      "height": 0.65,
      "angle": 2.8624052261117474,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-258",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 78.03125,
      "y": 92.5625,
      "w": 4.8705909549047535,
      "h": 1,
      "height": 0.65,
      "angle": 8.85795876362835,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-259",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 83.78125,
      "y": 92.96875,
      "w": 6.687792049697717,
      "h": 1,
      "height": 0.65,
      "angle": 0.5354589855645338,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-260",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 88,
      "y": 92.8125,
      "w": 1.789727632909544,
      "h": 1,
      "height": 0.65,
      "angle": -12.094757077012103,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-261",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 89.125,
      "y": 92.4375,
      "w": 0.625,
      "h": 1,
      "height": 0.65,
      "angle": -36.86989764584402,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-262",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 89.6875,
      "y": 91.625,
      "w": 1.3975424859373686,
      "h": 1,
      "height": 0.65,
      "angle": -63.43494882292201,
      "wallGroup": "acreage-248"
    },
    {
      "id": "acreage-263",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 95.3125,
      "y": 88.125,
      "w": 3.801726581436387,
      "h": 1,
      "height": 0.65,
      "angle": -80.53767779197439,
      "wallGroup": "acreage-263",
      "wallPath": {
        "points": [
          [
            95,
            90
          ],
          [
            96,
            84
          ],
          [
            102,
            81
          ],
          [
            110,
            81
          ],
          [
            118,
            85
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-264",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 95.90625,
      "y": 85.59375,
      "w": 1.4279574573494829,
      "h": 1,
      "height": 0.65,
      "angle": -66.80140948635182,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-265",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 96.625,
      "y": 84.375,
      "w": 1.4252192813739224,
      "h": 1,
      "height": 0.65,
      "angle": -52.125016348901795,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-266",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 97.65625,
      "y": 83.34375,
      "w": 1.5129648046137758,
      "h": 1,
      "height": 0.65,
      "angle": -38.290163192243064,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-267",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 99.8125,
      "y": 82.21875,
      "w": 3.389436715739062,
      "h": 1,
      "height": 0.65,
      "angle": -22.78240573048169,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-268",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 103.1875,
      "y": 81.28125,
      "w": 3.6683826477072974,
      "h": 1,
      "height": 0.65,
      "angle": -8.820379552021057,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-269",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 107,
      "y": 81.125,
      "w": 4.00780488547035,
      "h": 1,
      "height": 0.65,
      "angle": 3.5763343749973515,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-270",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 111,
      "y": 81.875,
      "w": 4.190763653560053,
      "h": 1,
      "height": 0.65,
      "angle": 17.354024636261325,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-271",
      "type": "hard",
      "kind": "fieldstoneborder",
      "x": 115.5,
      "y": 83.75,
      "w": 5.5901699437494745,
      "h": 1,
      "height": 0.65,
      "angle": 26.56505117707799,
      "wallGroup": "acreage-263"
    },
    {
      "id": "acreage-272",
      "type": "plant",
      "species": "tz-parkinsonia-aculeata",
      "x": 71,
      "y": 262,
      "w": 20,
      "h": 20,
      "height": 22.5,
      "angle": 0
    },
    {
      "id": "acreage-273",
      "type": "hard",
      "kind": "trashcart",
      "x": 48,
      "y": 188,
      "w": 2.2,
      "h": 2.6,
      "height": 3.7,
      "angle": 0
    },
    {
      "id": "acreage-274",
      "type": "hard",
      "kind": "recyclingcart",
      "x": 48,
      "y": 185,
      "w": 2.2,
      "h": 2.6,
      "height": 3.7,
      "angle": 0
    },
    {
      "id": "acreage-275",
      "type": "hard",
      "kind": "diningtable",
      "x": 92,
      "y": 153,
      "w": 6,
      "h": 3.5,
      "height": 2.5,
      "angle": 0,
      "deckMount": {
        "deck": "acreage-47",
        "x": 0.3695652173913043,
        "z": 0,
        "angle": 0
      }
    },
    {
      "id": "acreage-276",
      "type": "hard",
      "kind": "outdoorsofa",
      "x": 92,
      "y": 157,
      "w": 7,
      "h": 3.1,
      "height": 2.8,
      "angle": 0
    },
    {
      "id": "acreage-277",
      "type": "hard",
      "kind": "outdoorarmchair",
      "x": 93,
      "y": 149,
      "w": 3.2,
      "h": 3.1,
      "height": 2.8,
      "angle": 0
    },
    {
      "id": "acreage-278",
      "type": "hard",
      "kind": "grill",
      "x": 56,
      "y": 149,
      "w": 5,
      "h": 2.4,
      "height": 4,
      "angle": 0
    },
    {
      "id": "acreage-279",
      "type": "hard",
      "kind": "grill",
      "x": 53,
      "y": 154,
      "w": 5,
      "h": 2.4,
      "height": 4,
      "angle": 270
    },
    {
      "id": "acreage-280",
      "type": "hard",
      "kind": "deckbox",
      "x": 102,
      "y": 177,
      "w": 4.5,
      "h": 2,
      "height": 2.1,
      "angle": 90
    },
    {
      "id": "acreage-281",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 30,
      "y": 248,
      "w": 18,
      "h": 18,
      "height": 28,
      "angle": 0
    },
    {
      "id": "acreage-282",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 18,
      "y": 256,
      "w": 18,
      "h": 18,
      "height": 28,
      "angle": 0
    },
    {
      "id": "acreage-283",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 6,
      "y": 233,
      "w": 18,
      "h": 18,
      "height": 28,
      "angle": 0
    },
    {
      "id": "acreage-284",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 1,
      "y": 259,
      "w": 18,
      "h": 18,
      "height": 28,
      "angle": 0
    },
    {
      "id": "acreage-285",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 119,
      "y": 258,
      "w": 18,
      "h": 18,
      "height": 28,
      "angle": 0
    },
    {
      "id": "acreage-286",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 25,
      "y": 176,
      "w": 23,
      "h": 18,
      "height": 35,
      "angle": 0
    },
    {
      "id": "acreage-287",
      "type": "plant",
      "species": "tz-juniperus-ashei",
      "x": 10,
      "y": 153,
      "w": 25,
      "h": 18,
      "height": 40,
      "angle": 0
    },
    {
      "id": "acreage-288",
      "type": "hard",
      "kind": "trellis",
      "x": 60,
      "y": 191,
      "w": 4,
      "h": 0.5,
      "height": 12,
      "angle": 0
    },
    {
      "id": "acreage-289",
      "type": "hard",
      "kind": "trellis",
      "x": 64,
      "y": 191,
      "w": 4,
      "h": 0.5,
      "height": 12,
      "angle": 0
    },
    {
      "id": "acreage-290",
      "type": "hard",
      "kind": "trellis",
      "x": 85,
      "y": 191,
      "w": 4,
      "h": 0.5,
      "height": 12,
      "angle": 0
    },
    {
      "id": "acreage-291",
      "type": "hard",
      "kind": "trellis",
      "x": 89,
      "y": 191,
      "w": 4,
      "h": 0.5,
      "height": 12,
      "angle": 0
    },
    {
      "id": "acreage-292",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 146.5,
      "y": 287,
      "w": 6.0827625302982185,
      "h": 0.65,
      "height": 0.42,
      "angle": -80.53767779197439,
      "wallGroup": "acreage-292",
      "wallPath": {
        "points": [
          [
            146,
            290
          ],
          [
            147,
            284
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-293",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 78.5625,
      "y": 207.9375,
      "w": 3.6443449342783123,
      "h": 0.65,
      "height": 0.42,
      "angle": 30.96375653207352,
      "wallGroup": "acreage-293",
      "wallPath": {
        "points": [
          [
            77,
            207
          ],
          [
            82,
            210
          ],
          [
            85,
            209
          ],
          [
            88,
            207
          ],
          [
            83,
            204
          ],
          [
            78,
            204
          ],
          [
            77,
            206
          ]
        ],
        "curved": true
      }
    },
    {
      "id": "acreage-294",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 80.6875,
      "y": 209.125,
      "w": 1.231107225224513,
      "h": 0.65,
      "height": 0.42,
      "angle": 23.962488974578186,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-295",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 81.75,
      "y": 209.5,
      "w": 1.0307764064044151,
      "h": 0.65,
      "height": 0.42,
      "angle": 14.036243467926477,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-296",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 82.6875,
      "y": 209.625,
      "w": 0.875,
      "h": 0.65,
      "height": 0.42,
      "angle": 0,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-297",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 83.875,
      "y": 209.34375,
      "w": 1.6020007022470368,
      "h": 0.65,
      "height": 0.42,
      "angle": -20.556045219583464,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-298",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 85.75,
      "y": 208.40625,
      "w": 2.6048332480218384,
      "h": 0.65,
      "height": 0.42,
      "angle": -30.256437163529263,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-299",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 87,
      "y": 207.46875,
      "w": 0.6155536126122565,
      "h": 0.65,
      "height": 0.42,
      "angle": -66.03751102542182,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-300",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 87,
      "y": 206.875,
      "w": 0.6731456008918131,
      "h": 0.65,
      "height": 0.42,
      "angle": -111.80140948635182,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-301",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 86.5,
      "y": 206.21875,
      "w": 1.0174262872562316,
      "h": 0.65,
      "height": 0.42,
      "angle": -137.48955292199918,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-302",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 85.5,
      "y": 205.5,
      "w": 1.457737973711325,
      "h": 0.65,
      "height": 0.42,
      "angle": -149.03624346792648,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-303",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 84.25,
      "y": 204.84375,
      "w": 1.3707320124663318,
      "h": 0.65,
      "height": 0.42,
      "angle": -155.77225468204583,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-304",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 83,
      "y": 204.375,
      "w": 1.3050383136138188,
      "h": 0.65,
      "height": 0.42,
      "angle": -163.30075576600638,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-305",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 81.75,
      "y": 204.09375,
      "w": 1.2639842760097928,
      "h": 0.65,
      "height": 0.42,
      "angle": -171.4692343900519,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-306",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 80.5,
      "y": 204,
      "w": 1.25,
      "h": 0.65,
      "height": 0.42,
      "angle": 180,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-307",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 79.375,
      "y": 204.0625,
      "w": 1.0077822185373186,
      "h": 0.65,
      "height": 0.42,
      "angle": 172.8749836510982,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-308",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 78.5,
      "y": 204.25,
      "w": 0.7905694150420949,
      "h": 0.65,
      "height": 0.42,
      "angle": 161.56505117707798,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-309",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 77.875,
      "y": 204.5625,
      "w": 0.625,
      "h": 0.65,
      "height": 0.42,
      "angle": 143.13010235415598,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-310",
      "type": "hard",
      "kind": "limestoneborder",
      "x": 77.3125,
      "y": 205.375,
      "w": 1.3975424859373686,
      "h": 0.65,
      "height": 0.42,
      "angle": 116.56505117707799,
      "wallGroup": "acreage-293"
    },
    {
      "id": "acreage-311",
      "type": "bed",
      "points": [
        [
          77,
          207
        ],
        [
          79,
          204
        ],
        [
          82,
          204
        ],
        [
          85,
          205
        ],
        [
          87,
          207
        ],
        [
          85,
          209
        ],
        [
          83,
          210
        ],
        [
          80,
          209
        ]
      ],
      "material": "mulch",
      "smooth": false
    }
  ],
  "views": [
    {
      "id": "acreage-view-1",
      "name": "01 · House-side gate looking into backyard",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 104,
          "y": 163,
          "yaw": -0.033320995878247196,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-2",
      "name": "02 · Deck looking across backyard",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 77,
          "y": 150,
          "yaw": 0,
          "pitch": -0.1,
          "height": 9.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-3",
      "name": "03 · Fence corridor toward rear gate",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 103,
          "y": 129,
          "yaw": -0.2510026866430346,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-4",
      "name": "04 · Rear trellis looking toward house",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 93,
          "y": 85,
          "yaw": -2.8828217616260954,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-5",
      "name": "05 · Opposite corner looking across yard",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 49,
          "y": 94,
          "yaw": 2.3305590816706676,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-6",
      "name": "06 · Utility side looking toward deck",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 68,
          "y": 145,
          "yaw": -2.060753653048625,
          "pitch": -0.08,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-7",
      "name": "07 · Central clearing toward main oak",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 76,
          "y": 130,
          "yaw": 0.8086497862079112,
          "pitch": 0.06,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-8",
      "name": "08 · Side trail toward front yard",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 104,
          "y": 161,
          "yaw": 3.141592653589793,
          "pitch": -0.06,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-9",
      "name": "09 · Side trail looking back to gate",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 104,
          "y": 178,
          "yaw": -0.02499479361892016,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-10",
      "name": "10 · Front corner toward house-side trail",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 104,
          "y": 192,
          "yaw": 0,
          "pitch": -0.04,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-11",
      "name": "11 · Separate woodland trail — junction unverified",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 112,
          "y": 165,
          "yaw": 0.9505468408120752,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-12",
      "name": "12 · Front landing looking toward road",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 75,
          "y": 192,
          "yaw": -2.998009259943325,
          "pitch": -0.08,
          "height": 9.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-13",
      "name": "13 · Driveway looking toward house",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 43,
          "y": 279,
          "yaw": 0.300171170830112,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-14",
      "name": "14 · Front oak and sitting area",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 92,
          "y": 220,
          "yaw": 2.3086113869153615,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    },
    {
      "id": "acreage-view-15",
      "name": "15 · Meadow looking toward house",
      "mode": "walk",
      "camera": {
        "az": 0,
        "el": 0.6,
        "dist": 95,
        "target": [
          0,
          0,
          0
        ],
        "walk": {
          "x": 106,
          "y": 268,
          "yaw": -0.35299038782691045,
          "pitch": 0,
          "height": 5.5,
          "step": 1.25
        }
      },
      "lighting": {
        "style": "day",
        "az": 150,
        "alt": 48,
        "exposure": 1,
        "shadows": true,
        "look": "natural",
        "ao": true
      },
      "month": -1,
      "detail": "standard",
      "prototypes": false
    }
  ]
};
function buildStarter({uid}){const m=JSON.parse(JSON.stringify(acreageSnapshot));const ids=new Map(m.objects.map(o=>[o.id,uid()]));for(const o of m.objects){o.id=ids.get(o.id);if(o.wallGroup)o.wallGroup=ids.get(o.wallGroup);if(o.deckMount)o.deckMount.deck=ids.get(o.deckMount.deck);}for(const v of m.views)v.id=uid();return m;}
g.StudioAcreageExample={build:buildStarter,buildGarden:build};})(globalThis);

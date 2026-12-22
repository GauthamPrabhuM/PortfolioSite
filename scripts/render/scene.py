# Renders the images in public/assets/work with Blender (pip install bpy==4.2.0, Python 3.11).
# First: mkdir -p r3d && python tex.py   (needs Pillow, run from this folder)
# Then:  python scene.py board|boardoff|gap /abs/out.png 2400 1230 140
import bpy, json, math, sys, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as proj
shot,out,rw,rh,spp=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
import os; R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'r3d/')
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; random.seed(3)
def mat(n,col,metal=0,rough=.5,em=None,es=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=es
    return m
epoxy=mat('epoxy',(.012,.013,.016),0,.42); steel=mat('steel',(.62,.64,.68),1,.28); tin=mat('tin',(.75,.76,.78),1,.22)
gold=mat('gold',(.86,.56,.2),1,.25); ceram=mat('cer',(.30,.20,.12),0,.45); res=mat('res',(.02,.02,.025),0,.35); dark=mat('dark',(.004,.004,.006),0,.6)
sub=mat('sub',(.02,.07,.05),0,.4); lid=mat('lid',(.55,.57,.6),1,.36); plastic=mat('pl',(.018,.022,.035),0,.38); mark=mat('mark',(.35,.36,.38),0,.6)
hot=mat('hot',(1,.45,.08),0,.4,(1,.36,.05),14)
def box(x,y,z,w,d,h,m,bev=.03,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z+h/2)); o=bpy.context.object; o.scale=(w,d,h); o.rotation_euler[2]=rot
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    o.data.materials.append(m); return o
def inst(src,x,y,z=None,rot=0):
    o=src.copy(); o.location=(x,y,src.location.z if z is None else z); o.rotation_euler[2]=rot; sc.collection.objects.link(o); return o
def text(s,x,y,z,size,m,rot=0):
    bpy.ops.object.text_add(location=(x,y,z)); o=bpy.context.object; o.data.body=s; o.data.size=size; o.data.align_x='CENTER'; o.data.align_y='CENTER'; o.rotation_euler[2]=rot; o.data.materials.append(m)
# board
bpy.ops.mesh.primitive_plane_add(size=1); b=bpy.context.object; b.scale=(26,16,1)
pm=mat('pcb',(1,1,1),0,.35,coat=.35); nt=pm.node_tree; bs=nt.nodes['Principled BSDF']
ti=nt.nodes.new('ShaderNodeTexImage'); ti.image=bpy.data.images.load(R+'col.png'); mi=nt.nodes.new('ShaderNodeTexImage'); mi.image=bpy.data.images.load(R+'met.png'); mi.image.colorspace_settings.name='Non-Color'
gt=nt.nodes.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.7
bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.35; bu.inputs['Distance'].default_value=.02
for a,c in ((ti.outputs[0],bs.inputs['Base Color']),(mi.outputs[0],gt.inputs[0]),(gt.outputs[0],bs.inputs['Metallic']),(mi.outputs[0],bu.inputs['Height']),(bu.outputs[0],bs.inputs['Normal'])): nt.links.new(a,c)
b.data.materials.append(pm); box(0,0,-.17,26,16,.165,mat('edge',(.02,.05,.06),0,.6),0)
# passives
def passive(m,w=.36,d=.18,h=.15):
    a=box(0,0,.01,w*.62,d,h,m,.012); 
    c=[box(s*w*.4,0,.005,w*.22,d*1.04,h*1.04,tin,.015) for s in (-1,1)]
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=a
    for o in [a]+c: 
        o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='b')
    bpy.context.view_layer.objects.active=a; bpy.ops.object.join(); return a
A,B=passive(ceram),passive(res,h=.08)
for o in (A,B): o.location=(0,0,-5); 
za,zb=.085,.05
for i,(x,y,r) in enumerate(json.load(open(R+'parts.json'))):
    s,z=(A,za) if (i//9)%2 else (B,zb); inst(s,x,y,z,math.pi/2 if r else 0)
# main chip
box(1,0,0,4.2,4.2,.16,sub,.02); box(1,0,.16,3.3,3.3,.2,lid,.09)
text('NETWORK\nPROCESSOR',1,.1,.365,.34,mark)
def qfp(x,y,w,d,h=.24,pins=14,label=None,bodymat=epoxy,quad=True):
    o=box(x,y,.05,w,d,h,bodymat,.035)
    pin=box(0,0,-9,.075,.3,.05,tin,.01)
    for i in range(pins):
        t=(i-(pins-1)/2)*(w*.88/pins); inst(pin,x+t,y+d/2+.1,.035); inst(pin,x+t,y-d/2-.1,.035)
        if quad: u=(i-(pins-1)/2)*(d*.88/pins); inst(pin,x+w/2+.1,y+u,.035,math.pi/2); inst(pin,x-w/2-.1,y+u,.035,math.pi/2)
    if label: text(label,x,y,.05+h+.002,.2,mark)
    return o
qfp(-5.9,-3.1,1.95,1.95,.26,14)                      # the part at fault
for x,y in ((8.4,2.4),(8.4,-1.2),(8.4,-4.6),(-9.4,2.2),(-9.6,-6.2)): qfp(x,y,2.1,1.35,.22,13,None,epoxy,False)
# electrolytic caps and inductors
for x,y in ((-11.4,-2.6),(-11.4,-3.8),(5.3,4.2),(6.4,4.2),(-5.6,1.7),(-6.8,1.7),(11.6,-1),(11.6,.2),(11.6,1.4),(-1.2,-6.7+.2),(-4,4.0)):
    box(x,y,0,.95,.95,.12,plastic,.03); bpy.ops.mesh.primitive_cylinder_add(radius=.42,depth=.85,vertices=64,location=(x,y,.53)); o=bpy.context.object; o.data.materials.append(tin); k=o.modifiers.new('b','BEVEL'); k.width=.05; k.segments=3; bpy.ops.object.shade_smooth()
for x,y in ((-3.3,2.7),(-3.3,1.5),(4.9,-5.6)): box(x,y,0,.95,.95,.5,mat('ind',(.05,.052,.058),.3,.5),.08)
# port cages along the back
for i in range(8):
    x=-10.4+i*2.97; box(x,6.75,0,2.5,2.9,1.35,steel,.04); box(x,5.28,.2,2.05,.1,.95,dark,.02)
    inst(box(0,0,-9,.12,.06,.1,mat('led',(.1,1,.5),0,.4,(.12,.9,.45),6),0),x-1.02,5.25,1.22)
focus=Vector((-5.9,-3.1,.2)); marks={}
off=shot=='boardoff'
if off: shot='board'
if shot=='board':
    for sx in () if off else (-1,1): box(-5.9+sx*1.36,-3.1,.004,.05,2.77,.012,hot,0); box(-5.9,-3.1+sx*1.36,.004,2.77,.05,.012,hot,0)
    camp,look,lens,f=(-10.4,-14.6,7.9),(-2.9,-1.9,.1),46,1.2
    marks={'chip':(-5.9,-3.1,.32),'chip_l':(-7.3,-3.1,.1),'chip_r':(-4.5,-3.1,.1)}
else:
    # socket and a module that is lifted at one end
    cx,cy=-1.5,-4.6
    for o in [o for o in sc.objects if o.type=='MESH' and o.location.z>-1 and abs(o.location.y-cy)<1.05 and abs(o.location.x-cx)<4.6 and max(o.dimensions)<5]+[o for o in sc.objects if o.type=='MESH' and o.location.z>-1 and o.location.y<-5.2 and -6<o.location.x<4.5 and max(o.dimensions)<1.3]: o.hide_render=True
    box(cx,cy,0,7,.95,.62,plastic,.05); box(cx,cy,.60,6.6,.36,.03,dark,0)
    rot=math.radians(-3.4); piv=Vector((cx-3.3,cy,.64))
    def on(o):
        d=o.location-piv; o.location=piv+Vector((d.x*math.cos(-rot)-d.z*math.sin(-rot),d.y,d.x*math.sin(-rot)+d.z*math.cos(-rot))); o.rotation_euler[1]=rot
    on(box(cx,cy,.64,7,1.0,.95,mat('plug',(.62,.66,.72),0,.4),.07)); on(box(cx,cy-.52,.98,5.6,.05,.3,mat('rib',(.28,.3,.34),0,.5),.02))
    for i in range(24): on(box(cx-3.1+i*.27,cy-.12,.2,.1,.06,.5,gold,.01))
    camp,look,lens,f=(4.6,-15.2,4.3),(-.9,cy,.62),56,1.5; focus=Vector((cx+2.6,cy-.5,.8))
    marks={'a':(cx+.7,cy-.5,1.75),'b':(cx+3.75,cy-.5,.35)}
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); sc.collection.objects.link(cam); sc.camera=cam
cam.location=camp; cam.rotation_euler=(Vector(look)-Vector(camp)).to_track_quat('-Z','Y').to_euler(); cd.lens=lens; cd.dof.use_dof=True; cd.dof.focus_distance=(focus-Vector(camp)).dot((Vector(look)-Vector(camp)).normalized()); cd.dof.aperture_fstop=f*.12
def area(loc,to,size,e,c,sy=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.color=c; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.035,.075,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
if shot=='board':
    area((4,13,9),(0,0,0),14,1500,(.55,.72,1),3); area((-15,-2,9),(-3,-2,0),6,420,(.75,.85,1)); area((9,-10,10),(3,0,0),5,260,(.6,.75,1))
    if not off: area((-5.9,-3.1,1.9),(-5.9,-3.1,0),.9,42,(1,.5,.14))
else:
    area((3,8,8),(-1,-4,0),12,1100,(.6,.75,1),3); area((-7,-13,7),(-1,-5,.5),5,650,(1,.93,.85)); area((8,-9,5),(1,-5,.5),3,260,(1,.82,.6))
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=d.type=='METAL'
sc.cycles.device='GPU'; sc.cycles.samples=spp; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=6
sc.render.resolution_x=rw; sc.render.resolution_y=rh; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.render.filepath=out
bpy.context.view_layer.update()
print('MARKS',json.dumps({k:[round(v,4) for v in (lambda q:(q.x,1-q.y))(proj(sc,cam,Vector(p)))] for k,p in marks.items()}))
bpy.ops.render.render(write_still=True)

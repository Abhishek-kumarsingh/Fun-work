import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Block {
  type: 'grass' | 'dirt' | 'stone' | 'wood' | 'leaves' | 'water' | 'sand';
  x: number;
  y: number;
  breaking: number; // 0-10, 0 = not breaking, 10 = broken
}

interface Entity {
  type: 'player' | 'zombie' | 'creeper' | 'skeleton';
  x: number;
  y: number;
  direction: 'left' | 'right';
  action: 'idle' | 'walk' | 'mine' | 'attack';
}

const MinecraftAutoplay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [entities, setEntities] = useState<Entity[]>([]);
  const [worldTime, setWorldTime] = useState<'day' | 'sunset' | 'night'>('day');
  const [showControls, setShowControls] = useState(false);
  
  // Generate initial world
  useEffect(() => {
    // Create terrain
    const newBlocks: Block[] = [];
    
    // Generate ground layer
    for (let x = 0; x < 20; x++) {
      // Random height between 5 and 8
      const height = 5 + Math.floor(Math.random() * 4);
      
      // Add grass block at top
      newBlocks.push({
        type: 'grass',
        x: x,
        y: height,
        breaking: 0
      });
      
      // Add dirt blocks below grass
      for (let y = height + 1; y < height + 4; y++) {
        newBlocks.push({
          type: 'dirt',
          x: x,
          y: y,
          breaking: 0
        });
      }
      
      // Add stone blocks below dirt
      for (let y = height + 4; y < height + 10; y++) {
        newBlocks.push({
          type: 'stone',
          x: x,
          y: y,
          breaking: 0
        });
      }
      
      // Randomly add trees
      if (Math.random() < 0.2) {
        // Tree trunk
        for (let y = height - 1; y >= height - 4; y--) {
          newBlocks.push({
            type: 'wood',
            x: x,
            y: y,
            breaking: 0
          });
        }
        
        // Tree leaves
        for (let lx = x - 2; lx <= x + 2; lx++) {
          for (let ly = height - 4; ly >= height - 7; ly--) {
            // Skip if out of bounds
            if (lx < 0 || lx >= 20) continue;
            
            // Add leaves in a circular pattern
            const distance = Math.sqrt(Math.pow(lx - x, 2) + Math.pow(ly - (height - 5.5), 2));
            if (distance <= 2.5) {
              newBlocks.push({
                type: 'leaves',
                x: lx,
                y: ly,
                breaking: 0
              });
            }
          }
        }
      }
      
      // Randomly add water pools
      if (Math.random() < 0.1) {
        for (let wx = x; wx < x + 3 && wx < 20; wx++) {
          newBlocks.push({
            type: 'water',
            x: wx,
            y: height,
            breaking: 0
          });
        }
      }
      
      // Randomly add sand patches
      if (Math.random() < 0.15) {
        for (let sx = x; sx < x + 2 && sx < 20; sx++) {
          newBlocks.push({
            type: 'sand',
            x: sx,
            y: height,
            breaking: 0
          });
          
          // Add sand below surface
          for (let sy = height + 1; sy < height + 3; sy++) {
            newBlocks.push({
              type: 'sand',
              x: sx,
              y: sy,
              breaking: 0
            });
          }
        }
      }
    }
    
    setBlocks(newBlocks);
    
    // Add player entity
    setEntities([
      {
        type: 'player',
        x: 5,
        y: 4,
        direction: 'right',
        action: 'idle'
      },
      {
        type: 'zombie',
        x: 15,
        y: 4,
        direction: 'left',
        action: 'walk'
      }
    ]);
    
    // Start day/night cycle
    const timeCycle = setInterval(() => {
      setWorldTime(current => {
        if (current === 'day') return 'sunset';
        if (current === 'sunset') return 'night';
        return 'day';
      });
    }, 30000); // Change every 30 seconds
    
    return () => clearInterval(timeCycle);
  }, []);
  
  // Animation loop
  useEffect(() => {
    if (!isPlaying) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;
    
    // Game loop
    let lastTime = 0;
    let animationFrameId: number;
    
    const render = (time: number) => {
      // Calculate delta time
      const deltaTime = time - lastTime;
      lastTime = time;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw sky background based on time of day
      if (worldTime === 'day') {
        ctx.fillStyle = '#3CB3DA';
      } else if (worldTime === 'sunset') {
        ctx.fillStyle = '#FF7F50';
      } else {
        ctx.fillStyle = '#0A0A36';
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw sun or moon
      if (worldTime === 'day' || worldTime === 'sunset') {
        ctx.fillStyle = '#FFFF00';
        ctx.beginPath();
        ctx.arc(700, 100, 40, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(700, 100, 30, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Draw clouds
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(200, 80, 30, 0, Math.PI * 2);
      ctx.arc(230, 80, 40, 0, Math.PI * 2);
      ctx.arc(270, 80, 30, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(500, 120, 25, 0, Math.PI * 2);
      ctx.arc(530, 120, 35, 0, Math.PI * 2);
      ctx.arc(560, 120, 25, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw blocks
      blocks.forEach(block => {
        const blockSize = 30;
        const screenX = block.x * blockSize;
        const screenY = block.y * blockSize;
        
        // Skip if out of view
        if (screenX < -blockSize || screenX > canvas.width || 
            screenY < -blockSize || screenY > canvas.height) {
          return;
        }
        
        // Draw block based on type
        switch (block.type) {
          case 'grass':
            ctx.fillStyle = '#5D9C42';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            ctx.fillStyle = '#8B5A2B';
            ctx.fillRect(screenX, screenY + blockSize * 0.8, blockSize, blockSize * 0.2);
            break;
          case 'dirt':
            ctx.fillStyle = '#8B5A2B';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            break;
          case 'stone':
            ctx.fillStyle = '#7A7A7A';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            break;
          case 'wood':
            ctx.fillStyle = '#A0692C';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            ctx.fillStyle = '#8B5A2B';
            ctx.fillRect(screenX + blockSize * 0.3, screenY, blockSize * 0.4, blockSize);
            break;
          case 'leaves':
            ctx.fillStyle = '#3A5E2A';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            break;
          case 'water':
            ctx.fillStyle = '#3D6AFF';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            break;
          case 'sand':
            ctx.fillStyle = '#E3D4A0';
            ctx.fillRect(screenX, screenY, blockSize, blockSize);
            break;
        }
        
        // Draw block outline
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.strokeRect(screenX, screenY, blockSize, blockSize);
        
        // Draw breaking animation
        if (block.breaking > 0) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.fillRect(screenX, screenY, blockSize, blockSize);
          
          // Draw cracks based on breaking stage
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.beginPath();
          
          for (let i = 0; i < block.breaking; i++) {
            const startX = screenX + Math.random() * blockSize;
            const startY = screenY + Math.random() * blockSize;
            const endX = startX + (Math.random() * 10 - 5);
            const endY = startY + (Math.random() * 10 - 5);
            
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
          }
          
          ctx.stroke();
        }
      });
      
      // Draw entities
      entities.forEach(entity => {
        const entitySize = 30;
        const screenX = entity.x * entitySize;
        const screenY = entity.y * entitySize;
        
        // Skip if out of view
        if (screenX < -entitySize || screenX > canvas.width || 
            screenY < -entitySize || screenY > canvas.height) {
          return;
        }
        
        // Draw entity based on type
        switch (entity.type) {
          case 'player':
            // Draw player body
            ctx.fillStyle = '#3D6AFF'; // Blue shirt
            ctx.fillRect(screenX + 5, screenY + 10, 20, 15);
            
            // Draw player head
            ctx.fillStyle = '#FFC0CB'; // Pink skin
            ctx.fillRect(screenX + 8, screenY, 14, 10);
            
            // Draw player legs
            ctx.fillStyle = '#000080'; // Dark blue pants
            ctx.fillRect(screenX + 8, screenY + 25, 6, 5);
            ctx.fillRect(screenX + 16, screenY + 25, 6, 5);
            
            // Draw player arms
            if (entity.action === 'mine') {
              // Mining animation
              ctx.fillStyle = '#FFC0CB';
              if (entity.direction === 'right') {
                ctx.fillRect(screenX + 25, screenY + 10, 5, 10);
              } else {
                ctx.fillRect(screenX, screenY + 10, 5, 10);
              }
            } else {
              // Normal arms
              ctx.fillStyle = '#FFC0CB';
              ctx.fillRect(screenX, screenY + 10, 5, 10);
              ctx.fillRect(screenX + 25, screenY + 10, 5, 10);
            }
            break;
            
          case 'zombie':
            // Draw zombie body
            ctx.fillStyle = '#0C9E0A'; // Green body
            ctx.fillRect(screenX + 5, screenY + 10, 20, 15);
            
            // Draw zombie head
            ctx.fillStyle = '#0C9E0A'; // Green head
            ctx.fillRect(screenX + 8, screenY, 14, 10);
            
            // Draw zombie legs
            ctx.fillStyle = '#0A7A08'; // Dark green pants
            ctx.fillRect(screenX + 8, screenY + 25, 6, 5);
            ctx.fillRect(screenX + 16, screenY + 25, 6, 5);
            
            // Draw zombie arms
            ctx.fillStyle = '#0C9E0A';
            ctx.fillRect(screenX, screenY + 10, 5, 10);
            ctx.fillRect(screenX + 25, screenY + 10, 5, 10);
            break;
            
          case 'creeper':
            // Draw creeper body
            ctx.fillStyle = '#0C9E0A'; // Green body
            ctx.fillRect(screenX + 5, screenY + 5, 20, 25);
            
            // Draw creeper face
            ctx.fillStyle = '#000000';
            ctx.fillRect(screenX + 10, screenY + 10, 4, 4); // Eyes
            ctx.fillRect(screenX + 16, screenY + 10, 4, 4);
            ctx.fillRect(screenX + 12, screenY + 15, 6, 10); // Mouth
            break;
            
          case 'skeleton':
            // Draw skeleton body
            ctx.fillStyle = '#DBDBDB'; // White body
            ctx.fillRect(screenX + 5, screenY + 10, 20, 15);
            
            // Draw skeleton head
            ctx.fillStyle = '#DBDBDB'; // White head
            ctx.fillRect(screenX + 8, screenY, 14, 10);
            
            // Draw skeleton legs
            ctx.fillStyle = '#DBDBDB';
            ctx.fillRect(screenX + 8, screenY + 25, 6, 5);
            ctx.fillRect(screenX + 16, screenY + 25, 6, 5);
            
            // Draw skeleton arms
            ctx.fillStyle = '#DBDBDB';
            ctx.fillRect(screenX, screenY + 10, 5, 10);
            ctx.fillRect(screenX + 25, screenY + 10, 5, 10);
            
            // Draw bow
            ctx.strokeStyle = '#A0692C';
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (entity.direction === 'right') {
              ctx.arc(screenX + 30, screenY + 15, 5, Math.PI * 0.5, Math.PI * 1.5);
            } else {
              ctx.arc(screenX, screenY + 15, 5, Math.PI * 1.5, Math.PI * 0.5);
            }
            ctx.stroke();
            break;
        }
      });
      
      // Update entity positions and actions
      if (deltaTime > 0) {
        setEntities(prevEntities => {
          return prevEntities.map(entity => {
            // Clone the entity to avoid direct state mutation
            const newEntity = { ...entity };
            
            // Random chance to change direction
            if (Math.random() < 0.005) {
              newEntity.direction = newEntity.direction === 'left' ? 'right' : 'left';
            }
            
            // Random chance to change action
            if (Math.random() < 0.01) {
              const actions: Entity['action'][] = ['idle', 'walk', 'mine', 'attack'];
              newEntity.action = actions[Math.floor(Math.random() * actions.length)];
            }
            
            // Move entity based on action and direction
            if (newEntity.action === 'walk') {
              const moveSpeed = 0.01;
              if (newEntity.direction === 'left') {
                newEntity.x -= moveSpeed;
                // Wrap around if out of bounds
                if (newEntity.x < 0) newEntity.x = 19;
              } else {
                newEntity.x += moveSpeed;
                // Wrap around if out of bounds
                if (newEntity.x > 19) newEntity.x = 0;
              }
            }
            
            // Mining action
            if (newEntity.action === 'mine') {
              // Find a block to mine
              const targetX = Math.floor(newEntity.x) + (newEntity.direction === 'left' ? -1 : 1);
              const targetY = Math.floor(newEntity.y);
              
              // Update blocks being mined
              setBlocks(prevBlocks => {
                return prevBlocks.map(block => {
                  if (block.x === targetX && block.y === targetY) {
                    // Increase breaking stage
                    return {
                      ...block,
                      breaking: Math.min(block.breaking + 0.1, 10)
                    };
                  }
                  return block;
                });
              });
            }
            
            return newEntity;
          });
        });
      }
      
      // Continue animation loop
      animationFrameId = requestAnimationFrame(render);
    };
    
    animationFrameId = requestAnimationFrame(render);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, blocks, entities, worldTime]);
  
  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg shadow-minecraft">
      {/* Canvas for Minecraft world */}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
        onClick={() => setShowControls(!showControls)}
      />
      
      {/* Controls overlay */}
      {showControls && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-minecraft-menu p-4 rounded border-2 border-minecraft-stone flex gap-2"
        >
          <button 
            className="bg-minecraft-button-default hover:bg-minecraft-button-hover px-4 py-2 font-minecraft text-white border-2 border-black"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          
          <button 
            className="bg-minecraft-button-default hover:bg-minecraft-button-hover px-4 py-2 font-minecraft text-white border-2 border-black"
            onClick={() => setWorldTime(current => {
              if (current === 'day') return 'sunset';
              if (current === 'sunset') return 'night';
              return 'day';
            })}
          >
            Change Time
          </button>
          
          <button 
            className="bg-minecraft-button-default hover:bg-minecraft-button-hover px-4 py-2 font-minecraft text-white border-2 border-black"
            onClick={() => {
              // Add a random entity
              const types: Entity['type'][] = ['zombie', 'creeper', 'skeleton'];
              const randomType = types[Math.floor(Math.random() * types.length)];
              const randomX = Math.floor(Math.random() * 20);
              
              setEntities(prev => [
                ...prev,
                {
                  type: randomType,
                  x: randomX,
                  y: 4,
                  direction: Math.random() > 0.5 ? 'left' : 'right',
                  action: 'walk'
                }
              ]);
            }}
          >
            Add Mob
          </button>
        </motion.div>
      )}
      
      {/* Instruction overlay */}
      <div className="absolute top-4 left-4 bg-minecraft-menu p-2 rounded border-2 border-minecraft-stone">
        <p className="text-minecraft-text-primary text-xs">Click to show controls</p>
      </div>
    </div>
  );
};

export default MinecraftAutoplay;
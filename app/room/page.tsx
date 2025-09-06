'use client';

import {
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  useTracks,
  RoomContext,
  useVoiceAssistant,
  BarVisualizer,
  useLocalParticipant, 
  ControlBar
} from '@livekit/components-react';
import {Controls, Loading, Status} from '@/components/ui';
import { Room, Track } from 'livekit-client';
import '@livekit/components-styles';
import { useEffect, useState, useRef } from 'react';
import Spline from "@splinetool/react-spline";
import { v4 as uuidv4 } from 'uuid';


export default function Page() {
  const [room] = useState(() => `room-${uuidv4().slice(0, 8)}`);
  const [name] = useState(() => `user-${uuidv4().slice(0, 8)}`);
  console.log(`Joining room ${room} as ${name}`);
  const [roomInstance] = useState(
    () =>
      new Room({
        adaptiveStream: true,
        dynacast: true,
      }),
  );
  const [token, setToken] = useState('');
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const resp = await fetch(`/api/token?room=${room}&username=${name}`);
        const data = await resp.json();
        if (!mounted) return;
        if (data.token) {
          setToken(data.token);
          await roomInstance.connect(
            process.env.NEXT_PUBLIC_LIVEKIT_URL!,
            data.token,
          );
          roomInstance.localParticipant.setMicrophoneEnabled(true);
        }
      } catch (e) {
        console.error(e);
      }
    })();
    return () => {
      mounted = false;
      roomInstance.disconnect();
    };
  }, [roomInstance, room, name]);
  if (token === '') {
    return <Loading />;
  }
  return (
    <RoomContext.Provider value={roomInstance}>
        <RoomUI />
    </RoomContext.Provider>
  );
}


function RoomUI() {
    const splineRef = useRef(null)
    function onLoad(splineApp: any) {
      splineRef.current = splineApp
    }
    const { localParticipant } = useLocalParticipant();
    const { state, audioTrack } = useVoiceAssistant();
    return (
        <main className='bg-black w-full h-[100dvh] flex flex-col md:p-4 gap-3'>
            <RoomAudioRenderer />
            <Status status={state} />
            {(localParticipant?.isCameraEnabled || localParticipant?.isScreenShareEnabled) ? (
                <MyVideoConference />
            ) : (
                <div className='flex-1 rounded-xl bg-gray-900 relative'>
                    <Spline onLoad={onLoad} scene="https://prod.spline.design/aMiw1shJGQjvWqjn/scene.splinecode" className='w-full h-full' />
                    <div className="absolute bottom-0 w-full h-20 bg-black"></div>
                </div>
            )}
            <Controls />
        </main>
    )
}

function MyVideoConference() {
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false },
  );
  const filteredTracks = tracks.filter(
    (t) => !t.participant.identity.includes("agent")
  );
  return (
    <GridLayout
      tracks={filteredTracks}
      style={{ height: '100vh' }}
    >
      <ParticipantTile />
    </GridLayout>
  );
}
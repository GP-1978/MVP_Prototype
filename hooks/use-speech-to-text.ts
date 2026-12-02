import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"

// Voice input via the browser Web Speech API (Chrome, Edge, Safari). `supported` is false elsewhere.
// Final phrases are passed to `onFinalText`; call `toggle()` from a microphone button.
interface RecognitionResult {
  isFinal: boolean
  0: { transcript: string }
}
interface RecognitionEvent {
  resultIndex: number
  results: ArrayLike<RecognitionResult>
}
interface Recognition {
  continuous: boolean
  interimResults: boolean
  lang: string
  start(): void
  stop(): void
  onresult: ((e: RecognitionEvent) => void) | null
  onend: (() => void) | null
  onerror: (() => void) | null
}
type RecognitionCtor = new () => Recognition

function getCtor(): RecognitionCtor | undefined {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export function useSpeechToText(onFinalText: (text: string) => void, lang = "en-US") {
  const supported = useSyncExternalStore(
    () => () => {},
    () => Boolean(getCtor()),
    () => false
  )
  const [listening, setListening] = useState(false)
  const recognition = useRef<Recognition | null>(null)
  const callback = useRef(onFinalText)

  useEffect(() => {
    callback.current = onFinalText
  })
  useEffect(() => () => recognition.current?.stop(), [])

  const toggle = useCallback(() => {
    if (recognition.current && listening) {
      recognition.current.stop()
      return
    }
    const Ctor = getCtor()
    if (!Ctor) return
    const r = new Ctor()
    r.continuous = true
    r.interimResults = false
    r.lang = lang
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) callback.current(e.results[i][0].transcript)
      }
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    recognition.current = r
    r.start()
    setListening(true)
  }, [listening, lang])

  return { supported, listening, toggle }
}

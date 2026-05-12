"use client"

import * as React from "react"
import { useState, useRef, useCallback } from "react"
import { Upload, FileText, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type UploadState = "idle" | "selected" | "uploading" | "success" | "error"

interface UploadZoneProps {
    onUploadSuccess: (analysisId: number) => void
}

const ACCEPTED_EXTENSIONS = [".pcap", ".txt", ".log"]
const ACCEPT_STRING = ".pcap,.txt,.log"

function formatFileSize(bytes: number): string {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

function isValidFile(file: File): boolean {
    const fileName = file.name.toLowerCase()
    return ACCEPTED_EXTENSIONS.some((ext) => fileName.endsWith(ext))
}

export function UploadZone({ onUploadSuccess }: UploadZoneProps) {
    const [state, setState] = useState<UploadState>("idle")
    const [file, setFile] = useState<File | null>(null)
    const [progress, setProgress] = useState(0)
    const [analysisId, setAnalysisId] = useState<number | null>(null)
    const [errorMessage, setErrorMessage] = useState<string>("")
    const [isDragging, setIsDragging] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleFileSelect = useCallback((selectedFile: File) => {
        if (!isValidFile(selectedFile)) {
            setState("error")
            setErrorMessage("Invalid file type. Please upload .pcap, .txt, or .log files only.")
            return
        }
        setFile(selectedFile)
        setState("selected")
        setErrorMessage("")
    }, [])

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault()
            e.stopPropagation()
            setIsDragging(false)

            const droppedFile = e.dataTransfer.files[0]
            if (droppedFile) {
                handleFileSelect(droppedFile)
            }
        },
        [handleFileSelect]
    )

    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const selectedFile = e.target.files?.[0]
            if (selectedFile) {
                handleFileSelect(selectedFile)
            }
        },
        [handleFileSelect]
    )

    const handleZoneClick = useCallback(() => {
        if (state === "idle" || state === "error") {
            inputRef.current?.click()
        }
    }, [state])

    const handleUpload = useCallback(async () => {
        if (!file) return

        setState("uploading")
        setProgress(0)

        const formData = new FormData()
        formData.append("file", file)

        try {
            // Simulate progress since fetch doesn't support progress natively for uploads
            const progressInterval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 90) {
                        clearInterval(progressInterval)
                        return prev
                    }
                    return prev + Math.random() * 15
                })
            }, 200)

            const response = await fetch("http://localhost:8000/upload", {
                method: "POST",
                body: formData,
            })

            clearInterval(progressInterval)

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.statusText}`)
            }

            const data = await response.json()
            setProgress(100)
            setAnalysisId(data.analysisId ?? data.analysis_id ?? data.id)
            setState("success")
            onUploadSuccess(data.analysisId ?? data.analysis_id ?? data.id)
        } catch (err) {
            setState("error")
            setErrorMessage(err instanceof Error ? err.message : "Upload failed. Please try again.")
        }
    }, [file, onUploadSuccess])

    const handleReset = useCallback(() => {
        setState("idle")
        setFile(null)
        setProgress(0)
        setAnalysisId(null)
        setErrorMessage("")
        if (inputRef.current) {
            inputRef.current.value = ""
        }
    }, [])

    return (
        <div className="w-full">
            <input
                ref={inputRef}
                type="file"
                accept={ACCEPT_STRING}
                onChange={handleInputChange}
                className="hidden"
                aria-label="File upload input"
            />

            {/* Idle State */}
            {state === "idle" && (
                <div
                    onClick={handleZoneClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        "flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-8 transition-all cursor-pointer",
                        "bg-[#0a0f14] border-[#00ff88]/40 hover:border-[#00ff88] hover:bg-[#0a0f14]/80",
                        isDragging && "border-[#00ff88] bg-[#00ff88]/5 scale-[1.02]"
                    )}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            handleZoneClick()
                        }
                    }}
                >
                    <div className="rounded-full bg-[#00ff88]/10 p-4">
                        <Upload className="h-8 w-8 text-[#00ff88]" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-medium text-[#00ff88]">
                            Drop .pcap .txt .log files here
                        </p>
                        <p className="mt-1 text-xs text-gray-500">or click to browse</p>
                    </div>
                </div>
            )}

            {/* Selected State */}
            {state === "selected" && file && (
                <div className="rounded-lg border border-[#00ff88]/30 bg-[#0a0f14] p-6">
                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-[#00ff88]/10 p-3">
                            <FileText className="h-6 w-6 text-[#00ff88]" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                                {file.name}
                            </p>
                            <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                        </div>
                        <Button
                            onClick={handleUpload}
                            className="bg-[#00ff88] text-black hover:bg-[#00ff88]/90 font-semibold"
                        >
                            Upload
                        </Button>
                    </div>
                </div>
            )}

            {/* Uploading State */}
            {state === "uploading" && (
                <div className="rounded-lg border border-[#00ff88]/30 bg-[#0a0f14] p-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="rounded-lg bg-[#00ff88]/10 p-3">
                            <FileText className="h-6 w-6 text-[#00ff88]" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                                {file?.name}
                            </p>
                            <p className="text-xs text-gray-500">Uploading...</p>
                        </div>
                        <span className="text-sm font-mono text-[#00ff88]">
                            {Math.round(progress)}%
                        </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#00ff88]/20">
                        <div
                            className="h-full bg-[#00ff88] transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Success State */}
            {state === "success" && (
                <div className="rounded-lg border border-[#00ff88]/50 bg-[#00ff88]/5 p-6">
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-[#00ff88]/20 p-3">
                            <CheckCircle2 className="h-6 w-6 text-[#00ff88]" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-[#00ff88]">
                                Analysis complete
                            </p>
                            <p className="text-xs text-gray-400">
                                Analysis ID: <span className="font-mono text-white">{analysisId}</span>
                            </p>
                        </div>
                        <Button
                            onClick={handleReset}
                            variant="outline"
                            className="border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 hover:text-[#00ff88]"
                        >
                            Upload Another
                        </Button>
                    </div>
                </div>
            )}

            {/* Error State */}
            {state === "error" && (
                <div className="rounded-lg border border-red-500/50 bg-red-500/5 p-6">
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-red-500/20 p-3">
                            <XCircle className="h-6 w-6 text-red-500" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-red-500">Upload failed</p>
                            <p className="text-xs text-gray-400">{errorMessage}</p>
                        </div>
                        <Button
                            onClick={handleReset}
                            variant="outline"
                            className="border-red-500/30 text-red-500 hover:bg-red-500/10 hover:text-red-500"
                        >
                            Try Again
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
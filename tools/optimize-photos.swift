// ======================================
// PROJECT SAPTAPADI — PHOTO OPTIMISER
// Turns camera originals into web-ready JPEGs.
//
// Usage:
//   swift tools/optimize-photos.swift images/gallery images/photos
//
// For every JPEG in the source folder it writes
//   <out>/lg/<name>.jpg   1800px long edge (lightbox, hero)
//   <out>/sm/<name>.jpg    720px long edge (grid, cards)
//
// EXIF rotation is baked in, colour is converted to sRGB
// and all metadata is stripped.
// ======================================

import Foundation
import ImageIO
import CoreGraphics
import UniformTypeIdentifiers

let arguments = CommandLine.arguments

guard arguments.count == 3 else {
    print("Usage: swift tools/optimize-photos.swift <source-folder> <output-folder>")
    exit(1)
}

let sourceFolder = URL(fileURLWithPath: arguments[1])
let outputFolder = URL(fileURLWithPath: arguments[2])

let sizes: [(folder: String, longEdge: Int, quality: Double)] = [
    ("lg", 1800, 0.8),
    ("sm", 720, 0.76)
]

let sRGB = CGColorSpace(name: CGColorSpace.sRGB)!

func writeResized(_ source: CGImageSource, to destination: URL, longEdge: Int, quality: Double) -> Bool {
    let options: [CFString: Any] = [
        kCGImageSourceCreateThumbnailFromImageAlways: true,
        kCGImageSourceCreateThumbnailWithTransform: true,
        kCGImageSourceThumbnailMaxPixelSize: longEdge
    ]

    guard let resized = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else {
        return false
    }

    // Redraw into sRGB so every browser shows the same colours.
    guard let context = CGContext(
        data: nil,
        width: resized.width,
        height: resized.height,
        bitsPerComponent: 8,
        bytesPerRow: 0,
        space: sRGB,
        bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue
    ) else {
        return false
    }

    context.interpolationQuality = .high
    context.draw(resized, in: CGRect(x: 0, y: 0, width: resized.width, height: resized.height))

    guard
        let image = context.makeImage(),
        let output = CGImageDestinationCreateWithURL(destination as CFURL, UTType.jpeg.identifier as CFString, 1, nil)
    else {
        return false
    }

    let properties: [CFString: Any] = [
        kCGImageDestinationLossyCompressionQuality: quality
    ]

    CGImageDestinationAddImage(output, image, properties as CFDictionary)
    return CGImageDestinationFinalize(output)
}

let fileManager = FileManager.default

for size in sizes {
    try? fileManager.createDirectory(
        at: outputFolder.appendingPathComponent(size.folder),
        withIntermediateDirectories: true
    )
}

let files = (try? fileManager.contentsOfDirectory(at: sourceFolder, includingPropertiesForKeys: nil)) ?? []

let photos = files
    .filter { ["jpg", "jpeg"].contains($0.pathExtension.lowercased()) }
    .sorted { $0.lastPathComponent < $1.lastPathComponent }

for photo in photos {
    guard let source = CGImageSourceCreateWithURL(photo as CFURL, nil) else {
        print("Skipped \(photo.lastPathComponent)")
        continue
    }

    // "_P_P4652.JPG" -> "p4652.jpg"
    let name = photo.deletingPathExtension().lastPathComponent
        .lowercased()
        .trimmingCharacters(in: CharacterSet(charactersIn: "_"))
        .replacingOccurrences(of: "p_p", with: "p") + ".jpg"

    for size in sizes {
        let destination = outputFolder
            .appendingPathComponent(size.folder)
            .appendingPathComponent(name)

        let saved = writeResized(source, to: destination, longEdge: size.longEdge, quality: size.quality)
        print("\(saved ? "Saved" : "Failed") \(size.folder)/\(name)")
    }
}

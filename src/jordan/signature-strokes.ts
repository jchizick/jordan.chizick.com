// Pen centerlines in the original signature.svg coordinates. The artwork clips the brush
// to the ink's varying width, including the fine return strokes and the gaps in the flourish.
export const signatureStrokes = [
  { // J, from its entry curl through the crossing of its lower loop.
    d: `M 200 310
      C 180 312 164 309 163 291 C 157 256 204 231 242 212
      C 282 192 318 175 344 152 C 353 143 359 136 356 137
      C 348 134 339 153 333 165 C 307 222 290 274 268 327
      C 241 388 204 464 157 475 C 139 481 126 469 128 450
      C 130 406 184 357 227 331 C 249 315 265 305 280 299
      C 303 285 322 279 338 271`,
    width: 22, duration: 610,
  },
  { // o and its exit into the shoulder of the r.
    d: `M 338 271 C 328 274 309 303 310 319 C 309 337 324 333 336 317
      C 345 305 353 286 351 277 C 351 267 340 268 336 278
      C 330 290 340 296 352 292 C 368 287 377 278 386 265`,
    width: 17, duration: 140,
  },
  {
    d: `M 386 265 C 390 259 393 251 391 251 C 385 247 379 267 387 269
      C 393 271 406 270 400 279 C 390 294 374 316 385 321
      C 396 325 415 302 428 286`,
    width: 17, duration: 105,
  },
  { // d. The light upstroke returns down the broad side of the tall loop.
    d: `M 428 286 C 443 266 452 254 464 261 C 467 262 469 266 468 268
      C 464 251 441 270 430 289 C 416 311 423 323 436 313
      C 450 305 464 285 475 268 C 490 245 521 211 530 182
      C 539 157 516 177 507 191 C 488 221 466 264 465 287
      C 463 306 469 313 482 303 C 492 297 502 284 512 272`,
    width: 19, duration: 260,
  },
  {
    d: `M 512 272 C 531 249 545 239 555 253 C 549 240 527 259 516 277
      C 505 295 506 308 519 299 C 535 292 549 268 561 250
      C 552 265 545 283 546 294 C 548 306 567 288 582 269`,
    width: 17, duration: 140,
  },
  {
    d: `M 582 269 C 595 255 609 236 608 246 C 606 260 594 280 590 291
      C 608 267 633 236 646 238 C 654 238 643 259 638 272
      C 633 287 627 304 626 317`,
    width: 18, duration: 155,
  },
  { // The descending n opens into an oval, then sweeps back under the name.
    d: `M 626 317 C 624 340 633 356 650 365 C 667 373 684 376 702 369
      C 713 366 731 359 741 348 C 754 331 739 321 721 315
      C 698 309 671 312 632 316 C 559 322 510 335 453 352
      C 411 365 373 380 335 391 C 315 397 300 398 292 388`,
    width: 18, duration: 390,
  },
] as const

import type { SVGProps, JSX } from 'react';
export type IconVariant = 'outline' | 'solid';
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'dangerouslySetInnerHTML'> {
  /** Rendered size in px. 17 and below use the drawing fitted to 16 px; above 20 the line grows slower than the icon. */
  size?: number;
  /** Outline (default) or Solid. */
  variant?: IconVariant;
  /** Selected state: fills from outline to solid when true, about 150 ms. Takes over from variant. */
  active?: boolean;
  /** Accessible name. Without it the icon is decorative. */
  label?: string;
}
export declare function iconStroke(size: number): number;
/** Home */
export declare const HomeIcon: (props: IconProps) => JSX.Element;
/** Search */
export declare const SearchIcon: (props: IconProps) => JSX.Element;
/** Bell */
export declare const BellIcon: (props: IconProps) => JSX.Element;
/** Inbox */
export declare const InboxIcon: (props: IconProps) => JSX.Element;
/** Calendar */
export declare const CalendarIcon: (props: IconProps) => JSX.Element;
/** User */
export declare const UserIcon: (props: IconProps) => JSX.Element;
/** Folder */
export declare const FolderIcon: (props: IconProps) => JSX.Element;
/** Copy */
export declare const CopyIcon: (props: IconProps) => JSX.Element;
/** Eye */
export declare const EyeIcon: (props: IconProps) => JSX.Element;
/** Lock */
export declare const LockIcon: (props: IconProps) => JSX.Element;
/** Settings */
export declare const SettingsIcon: (props: IconProps) => JSX.Element;
/** Terminal */
export declare const TerminalIcon: (props: IconProps) => JSX.Element;
/** Send */
export declare const SendIcon: (props: IconProps) => JSX.Element;
/** Trash */
export declare const TrashIcon: (props: IconProps) => JSX.Element;
/** Mic */
export declare const MicIcon: (props: IconProps) => JSX.Element;
/** Branch */
export declare const BranchIcon: (props: IconProps) => JSX.Element;
/** Check */
export declare const CheckIcon: (props: IconProps) => JSX.Element;
/** X */
export declare const XIcon: (props: IconProps) => JSX.Element;
/** Plus */
export declare const PlusIcon: (props: IconProps) => JSX.Element;
/** Minus */
export declare const MinusIcon: (props: IconProps) => JSX.Element;
/** Chevron down */
export declare const ChevronDownIcon: (props: IconProps) => JSX.Element;
/** Chevron up */
export declare const ChevronUpIcon: (props: IconProps) => JSX.Element;
/** Chevron left */
export declare const ChevronLeftIcon: (props: IconProps) => JSX.Element;
/** Chevron right */
export declare const ChevronRightIcon: (props: IconProps) => JSX.Element;
/** Chevrons up down */
export declare const ChevronsUpDownIcon: (props: IconProps) => JSX.Element;
/** Arrow right */
export declare const ArrowRightIcon: (props: IconProps) => JSX.Element;
/** Arrow left */
export declare const ArrowLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow up */
export declare const ArrowUpIcon: (props: IconProps) => JSX.Element;
/** Arrow down */
export declare const ArrowDownIcon: (props: IconProps) => JSX.Element;
/** Arrow up right */
export declare const ArrowUpRightIcon: (props: IconProps) => JSX.Element;
/** Menu */
export declare const MenuIcon: (props: IconProps) => JSX.Element;
/** More */
export declare const MoreIcon: (props: IconProps) => JSX.Element;
/** Undo */
export declare const UndoIcon: (props: IconProps) => JSX.Element;
/** Refresh */
export declare const RefreshIcon: (props: IconProps) => JSX.Element;
/** Download */
export declare const DownloadIcon: (props: IconProps) => JSX.Element;
/** Upload */
export declare const UploadIcon: (props: IconProps) => JSX.Element;
/** Loader */
export declare const LoaderIcon: (props: IconProps) => JSX.Element;
/** File */
export declare const FileIcon: (props: IconProps) => JSX.Element;
/** Mail */
export declare const MailIcon: (props: IconProps) => JSX.Element;
/** Star */
export declare const StarIcon: (props: IconProps) => JSX.Element;
/** Users */
export declare const UsersIcon: (props: IconProps) => JSX.Element;
/** Play */
export declare const PlayIcon: (props: IconProps) => JSX.Element;
/** Pause */
export declare const PauseIcon: (props: IconProps) => JSX.Element;
/** Sparkles */
export declare const SparklesIcon: (props: IconProps) => JSX.Element;
/** Shield check */
export declare const ShieldCheckIcon: (props: IconProps) => JSX.Element;
/** Zap */
export declare const ZapIcon: (props: IconProps) => JSX.Element;
/** Sun */
export declare const SunIcon: (props: IconProps) => JSX.Element;
/** Moon */
export declare const MoonIcon: (props: IconProps) => JSX.Element;
/** Globe */
export declare const GlobeIcon: (props: IconProps) => JSX.Element;
/** Alert */
export declare const AlertIcon: (props: IconProps) => JSX.Element;
/** Circle check */
export declare const CircleCheckIcon: (props: IconProps) => JSX.Element;
/** Clock */
export declare const ClockIcon: (props: IconProps) => JSX.Element;
/** Tag */
export declare const TagIcon: (props: IconProps) => JSX.Element;
/** Pencil */
export declare const PencilIcon: (props: IconProps) => JSX.Element;
/** Link */
export declare const LinkIcon: (props: IconProps) => JSX.Element;
/** Image */
export declare const ImageIcon: (props: IconProps) => JSX.Element;
/** Sliders */
export declare const SlidersIcon: (props: IconProps) => JSX.Element;
/** Message */
export declare const MessageIcon: (props: IconProps) => JSX.Element;
/** Book open */
export declare const BookOpenIcon: (props: IconProps) => JSX.Element;
/** Eye off */
export declare const EyeOffIcon: (props: IconProps) => JSX.Element;
/** Info */
export declare const InfoIcon: (props: IconProps) => JSX.Element;
/** Warning */
export declare const WarningIcon: (props: IconProps) => JSX.Element;
/** Help */
export declare const HelpIcon: (props: IconProps) => JSX.Element;
/** Circle x */
export declare const CircleXIcon: (props: IconProps) => JSX.Element;
/** Circle plus */
export declare const CirclePlusIcon: (props: IconProps) => JSX.Element;
/** External link */
export declare const ExternalLinkIcon: (props: IconProps) => JSX.Element;
/** Share */
export declare const ShareIcon: (props: IconProps) => JSX.Element;
/** Log out */
export declare const LogOutIcon: (props: IconProps) => JSX.Element;
/** Log in */
export declare const LogInIcon: (props: IconProps) => JSX.Element;
/** Filter */
export declare const FilterIcon: (props: IconProps) => JSX.Element;
/** Grid */
export declare const GridIcon: (props: IconProps) => JSX.Element;
/** List */
export declare const ListIcon: (props: IconProps) => JSX.Element;
/** Sidebar */
export declare const SidebarIcon: (props: IconProps) => JSX.Element;
/** Maximize */
export declare const MaximizeIcon: (props: IconProps) => JSX.Element;
/** Minimize */
export declare const MinimizeIcon: (props: IconProps) => JSX.Element;
/** Grip */
export declare const GripIcon: (props: IconProps) => JSX.Element;
/** Heart */
export declare const HeartIcon: (props: IconProps) => JSX.Element;
/** Bookmark */
export declare const BookmarkIcon: (props: IconProps) => JSX.Element;
/** Pin */
export declare const PinIcon: (props: IconProps) => JSX.Element;
/** Paperclip */
export declare const PaperclipIcon: (props: IconProps) => JSX.Element;
/** Archive */
export declare const ArchiveIcon: (props: IconProps) => JSX.Element;
/** Layers */
export declare const LayersIcon: (props: IconProps) => JSX.Element;
/** Gift */
export declare const GiftIcon: (props: IconProps) => JSX.Element;
/** Package */
export declare const PackageIcon: (props: IconProps) => JSX.Element;
/** Flag */
export declare const FlagIcon: (props: IconProps) => JSX.Element;
/** Map pin */
export declare const MapPinIcon: (props: IconProps) => JSX.Element;
/** Building */
export declare const BuildingIcon: (props: IconProps) => JSX.Element;
/** Briefcase */
export declare const BriefcaseIcon: (props: IconProps) => JSX.Element;
/** Rocket */
export declare const RocketIcon: (props: IconProps) => JSX.Element;
/** Target */
export declare const TargetIcon: (props: IconProps) => JSX.Element;
/** Lightbulb */
export declare const LightbulbIcon: (props: IconProps) => JSX.Element;
/** Key */
export declare const KeyIcon: (props: IconProps) => JSX.Element;
/** Receipt */
export declare const ReceiptIcon: (props: IconProps) => JSX.Element;
/** Code */
export declare const CodeIcon: (props: IconProps) => JSX.Element;
/** Command */
export declare const CommandIcon: (props: IconProps) => JSX.Element;
/** Keyboard */
export declare const KeyboardIcon: (props: IconProps) => JSX.Element;
/** Bot */
export declare const BotIcon: (props: IconProps) => JSX.Element;
/** Wand */
export declare const WandIcon: (props: IconProps) => JSX.Element;
/** Hash */
export declare const HashIcon: (props: IconProps) => JSX.Element;
/** At sign */
export declare const AtSignIcon: (props: IconProps) => JSX.Element;
/** Bar chart */
export declare const BarChartIcon: (props: IconProps) => JSX.Element;
/** Trending up */
export declare const TrendingUpIcon: (props: IconProps) => JSX.Element;
/** Pie chart */
export declare const PieChartIcon: (props: IconProps) => JSX.Element;
/** Activity */
export declare const ActivityIcon: (props: IconProps) => JSX.Element;
/** Database */
export declare const DatabaseIcon: (props: IconProps) => JSX.Element;
/** Server */
export declare const ServerIcon: (props: IconProps) => JSX.Element;
/** Cloud */
export declare const CloudIcon: (props: IconProps) => JSX.Element;
/** Phone */
export declare const PhoneIcon: (props: IconProps) => JSX.Element;
/** Camera */
export declare const CameraIcon: (props: IconProps) => JSX.Element;
/** Video */
export declare const VideoIcon: (props: IconProps) => JSX.Element;
/** Volume */
export declare const VolumeIcon: (props: IconProps) => JSX.Element;
/** Mic off */
export declare const MicOffIcon: (props: IconProps) => JSX.Element;
/** Wifi */
export declare const WifiIcon: (props: IconProps) => JSX.Element;
/** Monitor */
export declare const MonitorIcon: (props: IconProps) => JSX.Element;
/** Smartphone */
export declare const SmartphoneIcon: (props: IconProps) => JSX.Element;
/** Credit card */
export declare const CreditCardIcon: (props: IconProps) => JSX.Element;
/** Shopping bag */
export declare const ShoppingBagIcon: (props: IconProps) => JSX.Element;
/** User plus */
export declare const UserPlusIcon: (props: IconProps) => JSX.Element;
/** Thumbs up */
export declare const ThumbsUpIcon: (props: IconProps) => JSX.Element;
/** Quote */
export declare const QuoteIcon: (props: IconProps) => JSX.Element;
/** Arrow down left */
export declare const ArrowDownLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow down right */
export declare const ArrowDownRightIcon: (props: IconProps) => JSX.Element;
/** Arrow up left */
export declare const ArrowUpLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow left right */
export declare const ArrowLeftRightIcon: (props: IconProps) => JSX.Element;
/** Arrow up down */
export declare const ArrowUpDownIcon: (props: IconProps) => JSX.Element;
/** Chevrons left */
export declare const ChevronsLeftIcon: (props: IconProps) => JSX.Element;
/** Chevrons right */
export declare const ChevronsRightIcon: (props: IconProps) => JSX.Element;
/** Corner down left */
export declare const CornerDownLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow undo */
export declare const ArrowUndoIcon: (props: IconProps) => JSX.Element;
/** Arrow redo */
export declare const ArrowRedoIcon: (props: IconProps) => JSX.Element;
/** Square */
export declare const SquareIcon: (props: IconProps) => JSX.Element;
/** Circle */
export declare const CircleIcon: (props: IconProps) => JSX.Element;
/** More vertical */
export declare const MoreVerticalIcon: (props: IconProps) => JSX.Element;
/** Zoom in */
export declare const ZoomInIcon: (props: IconProps) => JSX.Element;
/** Zoom out */
export declare const ZoomOutIcon: (props: IconProps) => JSX.Element;
/** Panel right */
export declare const PanelRightIcon: (props: IconProps) => JSX.Element;
/** Circle dot */
export declare const CircleDotIcon: (props: IconProps) => JSX.Element;
/** Ban */
export declare const BanIcon: (props: IconProps) => JSX.Element;
/** Bell ring */
export declare const BellRingIcon: (props: IconProps) => JSX.Element;
/** Bell off */
export declare const BellOffIcon: (props: IconProps) => JSX.Element;
/** Mail open */
export declare const MailOpenIcon: (props: IconProps) => JSX.Element;
/** Messages */
export declare const MessagesIcon: (props: IconProps) => JSX.Element;
/** Message circle */
export declare const MessageCircleIcon: (props: IconProps) => JSX.Element;
/** Thumbs down */
export declare const ThumbsDownIcon: (props: IconProps) => JSX.Element;
/** User check */
export declare const UserCheckIcon: (props: IconProps) => JSX.Element;
/** Bold */
export declare const BoldIcon: (props: IconProps) => JSX.Element;
/** Italic */
export declare const ItalicIcon: (props: IconProps) => JSX.Element;
/** Underline */
export declare const UnderlineIcon: (props: IconProps) => JSX.Element;
/** Strikethrough */
export declare const StrikethroughIcon: (props: IconProps) => JSX.Element;
/** Type */
export declare const TypeIcon: (props: IconProps) => JSX.Element;
/** Align left */
export declare const AlignLeftIcon: (props: IconProps) => JSX.Element;
/** List checks */
export declare const ListChecksIcon: (props: IconProps) => JSX.Element;
/** Pen line */
export declare const PenLineIcon: (props: IconProps) => JSX.Element;
/** Scissors */
export declare const ScissorsIcon: (props: IconProps) => JSX.Element;
/** History */
export declare const HistoryIcon: (props: IconProps) => JSX.Element;
/** Folder open */
export declare const FolderOpenIcon: (props: IconProps) => JSX.Element;
/** File code */
export declare const FileCodeIcon: (props: IconProps) => JSX.Element;
/** File plus */
export declare const FilePlusIcon: (props: IconProps) => JSX.Element;
/** Cloud upload */
export declare const CloudUploadIcon: (props: IconProps) => JSX.Element;
/** Clipboard */
export declare const ClipboardIcon: (props: IconProps) => JSX.Element;
/** Wallet */
export declare const WalletIcon: (props: IconProps) => JSX.Element;
/** Landmark */
export declare const LandmarkIcon: (props: IconProps) => JSX.Element;
/** Trending down */
export declare const TrendingDownIcon: (props: IconProps) => JSX.Element;
/** Gauge */
export declare const GaugeIcon: (props: IconProps) => JSX.Element;
/** Headphones */
export declare const HeadphonesIcon: (props: IconProps) => JSX.Element;
/** Laptop */
export declare const LaptopIcon: (props: IconProps) => JSX.Element;
/** Volume x */
export declare const VolumeXIcon: (props: IconProps) => JSX.Element;
/** Skip forward */
export declare const SkipForwardIcon: (props: IconProps) => JSX.Element;
/** Skip back */
export declare const SkipBackIcon: (props: IconProps) => JSX.Element;
/** Music */
export declare const MusicIcon: (props: IconProps) => JSX.Element;
/** Sparkle */
export declare const SparkleIcon: (props: IconProps) => JSX.Element;
/** Braces */
export declare const BracesIcon: (props: IconProps) => JSX.Element;
/** Git merge */
export declare const GitMergeIcon: (props: IconProps) => JSX.Element;
/** Git pull request */
export declare const GitPullRequestIcon: (props: IconProps) => JSX.Element;
/** Shield */
export declare const ShieldIcon: (props: IconProps) => JSX.Element;
/** Unlock */
export declare const UnlockIcon: (props: IconProps) => JSX.Element;
/** Calendar days */
export declare const CalendarDaysIcon: (props: IconProps) => JSX.Element;
/** Timer */
export declare const TimerIcon: (props: IconProps) => JSX.Element;
/** Flame */
export declare const FlameIcon: (props: IconProps) => JSX.Element;
/** Droplet */
export declare const DropletIcon: (props: IconProps) => JSX.Element;
/** Reply */
export declare const ReplyIcon: (props: IconProps) => JSX.Element;
/** Forward */
export declare const ForwardIcon: (props: IconProps) => JSX.Element;
/** Move */
export declare const MoveIcon: (props: IconProps) => JSX.Element;
/** Sort ascending */
export declare const SortAscendingIcon: (props: IconProps) => JSX.Element;
/** Sort descending */
export declare const SortDescendingIcon: (props: IconProps) => JSX.Element;
/** Square check */
export declare const SquareCheckIcon: (props: IconProps) => JSX.Element;
/** Toggle left */
export declare const ToggleLeftIcon: (props: IconProps) => JSX.Element;
/** Toggle right */
export declare const ToggleRightIcon: (props: IconProps) => JSX.Element;
/** Columns */
export declare const ColumnsIcon: (props: IconProps) => JSX.Element;
/** Table */
export declare const TableIcon: (props: IconProps) => JSX.Element;
/** Kanban */
export declare const KanbanIcon: (props: IconProps) => JSX.Element;
/** Layout dashboard */
export declare const LayoutDashboardIcon: (props: IconProps) => JSX.Element;
/** App window */
export declare const AppWindowIcon: (props: IconProps) => JSX.Element;
/** Highlighter */
export declare const HighlighterIcon: (props: IconProps) => JSX.Element;
/** Eraser */
export declare const EraserIcon: (props: IconProps) => JSX.Element;
/** Clipboard check */
export declare const ClipboardCheckIcon: (props: IconProps) => JSX.Element;
/** File check */
export declare const FileCheckIcon: (props: IconProps) => JSX.Element;
/** File image */
export declare const FileImageIcon: (props: IconProps) => JSX.Element;
/** Files */
export declare const FilesIcon: (props: IconProps) => JSX.Element;
/** Folder plus */
export declare const FolderPlusIcon: (props: IconProps) => JSX.Element;
/** Cloud download */
export declare const CloudDownloadIcon: (props: IconProps) => JSX.Element;
/** Save */
export declare const SaveIcon: (props: IconProps) => JSX.Element;
/** Printer */
export declare const PrinterIcon: (props: IconProps) => JSX.Element;
/** Phone call */
export declare const PhoneCallIcon: (props: IconProps) => JSX.Element;
/** Phone off */
export declare const PhoneOffIcon: (props: IconProps) => JSX.Element;
/** Video off */
export declare const VideoOffIcon: (props: IconProps) => JSX.Element;
/** Send horizontal */
export declare const SendHorizontalIcon: (props: IconProps) => JSX.Element;
/** User minus */
export declare const UserMinusIcon: (props: IconProps) => JSX.Element;
/** User x */
export declare const UserXIcon: (props: IconProps) => JSX.Element;
/** Id card */
export declare const IdCardIcon: (props: IconProps) => JSX.Element;
/** Badge check */
export declare const BadgeCheckIcon: (props: IconProps) => JSX.Element;
/** Smile */
export declare const SmileIcon: (props: IconProps) => JSX.Element;
/** Crown */
export declare const CrownIcon: (props: IconProps) => JSX.Element;
/** Shopping cart */
export declare const ShoppingCartIcon: (props: IconProps) => JSX.Element;
/** Banknote */
export declare const BanknoteIcon: (props: IconProps) => JSX.Element;
/** Coins */
export declare const CoinsIcon: (props: IconProps) => JSX.Element;
/** Store */
export declare const StoreIcon: (props: IconProps) => JSX.Element;
/** Truck */
export declare const TruckIcon: (props: IconProps) => JSX.Element;
/** Ticket */
export declare const TicketIcon: (props: IconProps) => JSX.Element;
/** Calculator */
export declare const CalculatorIcon: (props: IconProps) => JSX.Element;
/** Qr code */
export declare const QrCodeIcon: (props: IconProps) => JSX.Element;
/** Line chart */
export declare const LineChartIcon: (props: IconProps) => JSX.Element;
/** Percent */
export declare const PercentIcon: (props: IconProps) => JSX.Element;
/** Cpu */
export declare const CpuIcon: (props: IconProps) => JSX.Element;
/** Hard drive */
export declare const HardDriveIcon: (props: IconProps) => JSX.Element;
/** Battery */
export declare const BatteryIcon: (props: IconProps) => JSX.Element;
/** Plug */
export declare const PlugIcon: (props: IconProps) => JSX.Element;
/** Bug */
export declare const BugIcon: (props: IconProps) => JSX.Element;
/** Brain */
export declare const BrainIcon: (props: IconProps) => JSX.Element;
/** Puzzle */
export declare const PuzzleIcon: (props: IconProps) => JSX.Element;
/** Fingerprint */
export declare const FingerprintIcon: (props: IconProps) => JSX.Element;
/** Calendar check */
export declare const CalendarCheckIcon: (props: IconProps) => JSX.Element;
/** Alarm clock */
export declare const AlarmClockIcon: (props: IconProps) => JSX.Element;
/** Hourglass */
export declare const HourglassIcon: (props: IconProps) => JSX.Element;
/** Map */
export declare const MapIcon: (props: IconProps) => JSX.Element;
/** Navigation */
export declare const NavigationIcon: (props: IconProps) => JSX.Element;
/** Compass */
export declare const CompassIcon: (props: IconProps) => JSX.Element;
/** Plane */
export declare const PlaneIcon: (props: IconProps) => JSX.Element;
/** Circle dashed */
export declare const CircleDashedIcon: (props: IconProps) => JSX.Element;
/** Octagon alert */
export declare const OctagonAlertIcon: (props: IconProps) => JSX.Element;
/** Bookmark check */
export declare const BookmarkCheckIcon: (props: IconProps) => JSX.Element;
/** Star half */
export declare const StarHalfIcon: (props: IconProps) => JSX.Element;
/** Check check */
export declare const CheckCheckIcon: (props: IconProps) => JSX.Element;
/** Mouse pointer */
export declare const MousePointerIcon: (props: IconProps) => JSX.Element;
/** Expand */
export declare const ExpandIcon: (props: IconProps) => JSX.Element;
/** List ordered */
export declare const ListOrderedIcon: (props: IconProps) => JSX.Element;
/** Heading */
export declare const HeadingIcon: (props: IconProps) => JSX.Element;
/** Align center */
export declare const AlignCenterIcon: (props: IconProps) => JSX.Element;
/** Align right */
export declare const AlignRightIcon: (props: IconProps) => JSX.Element;
/** Unlink */
export declare const UnlinkIcon: (props: IconProps) => JSX.Element;
/** Languages */
export declare const LanguagesIcon: (props: IconProps) => JSX.Element;
/** File minus */
export declare const FileMinusIcon: (props: IconProps) => JSX.Element;
/** File search */
export declare const FileSearchIcon: (props: IconProps) => JSX.Element;
/** File spreadsheet */
export declare const FileSpreadsheetIcon: (props: IconProps) => JSX.Element;
/** Folder check */
export declare const FolderCheckIcon: (props: IconProps) => JSX.Element;
/** Sticky note */
export declare const StickyNoteIcon: (props: IconProps) => JSX.Element;
/** Newspaper */
export declare const NewspaperIcon: (props: IconProps) => JSX.Element;
/** Rss */
export declare const RssIcon: (props: IconProps) => JSX.Element;
/** Megaphone */
export declare const MegaphoneIcon: (props: IconProps) => JSX.Element;
/** User round */
export declare const UserRoundIcon: (props: IconProps) => JSX.Element;
/** Users round */
export declare const UsersRoundIcon: (props: IconProps) => JSX.Element;
/** Hand */
export declare const HandIcon: (props: IconProps) => JSX.Element;
/** Dollar sign */
export declare const DollarSignIcon: (props: IconProps) => JSX.Element;
/** Piggy bank */
export declare const PiggyBankIcon: (props: IconProps) => JSX.Element;
/** Barcode */
export declare const BarcodeIcon: (props: IconProps) => JSX.Element;
/** Gem */
export declare const GemIcon: (props: IconProps) => JSX.Element;
/** Tablet */
export declare const TabletIcon: (props: IconProps) => JSX.Element;
/** Watch */
export declare const WatchIcon: (props: IconProps) => JSX.Element;
/** Mouse */
export declare const MouseIcon: (props: IconProps) => JSX.Element;
/** Wifi off */
export declare const WifiOffIcon: (props: IconProps) => JSX.Element;
/** Film */
export declare const FilmIcon: (props: IconProps) => JSX.Element;
/** Image plus */
export declare const ImagePlusIcon: (props: IconProps) => JSX.Element;
/** Repeat */
export declare const RepeatIcon: (props: IconProps) => JSX.Element;
/** Shuffle */
export declare const ShuffleIcon: (props: IconProps) => JSX.Element;
/** Volume 1 */
export declare const Volume1Icon: (props: IconProps) => JSX.Element;
/** Crop */
export declare const CropIcon: (props: IconProps) => JSX.Element;
/** Bar chart horizontal */
export declare const BarChartHorizontalIcon: (props: IconProps) => JSX.Element;
/** Area chart */
export declare const AreaChartIcon: (props: IconProps) => JSX.Element;
/** Workflow */
export declare const WorkflowIcon: (props: IconProps) => JSX.Element;
/** Webhook */
export declare const WebhookIcon: (props: IconProps) => JSX.Element;
/** Git commit */
export declare const GitCommitIcon: (props: IconProps) => JSX.Element;
/** Wrench */
export declare const WrenchIcon: (props: IconProps) => JSX.Element;
/** Scan face */
export declare const ScanFaceIcon: (props: IconProps) => JSX.Element;
/** Shield alert */
export declare const ShieldAlertIcon: (props: IconProps) => JSX.Element;
/** Trophy */
export declare const TrophyIcon: (props: IconProps) => JSX.Element;
/** Award */
export declare const AwardIcon: (props: IconProps) => JSX.Element;
/** Graduation cap */
export declare const GraduationCapIcon: (props: IconProps) => JSX.Element;
/** Palette */
export declare const PaletteIcon: (props: IconProps) => JSX.Element;
/** Coffee */
export declare const CoffeeIcon: (props: IconProps) => JSX.Element;
/** Calendar plus */
export declare const CalendarPlusIcon: (props: IconProps) => JSX.Element;
/** Book */
export declare const BookIcon: (props: IconProps) => JSX.Element;
/** Scale */
export declare const ScaleIcon: (props: IconProps) => JSX.Element;
/** Car */
export declare const CarIcon: (props: IconProps) => JSX.Element;
/** Cloud rain */
export declare const CloudRainIcon: (props: IconProps) => JSX.Element;
/** Snowflake */
export declare const SnowflakeIcon: (props: IconProps) => JSX.Element;
/** Leaf */
export declare const LeafIcon: (props: IconProps) => JSX.Element;
/** Circle pause */
export declare const CirclePauseIcon: (props: IconProps) => JSX.Element;
/** Circle stop */
export declare const CircleStopIcon: (props: IconProps) => JSX.Element;
/** Badge alert */
export declare const BadgeAlertIcon: (props: IconProps) => JSX.Element;
/** Life buoy */
export declare const LifeBuoyIcon: (props: IconProps) => JSX.Element;
/** Square pen */
export declare const SquarePenIcon: (props: IconProps) => JSX.Element;
/** Panel left close */
export declare const PanelLeftCloseIcon: (props: IconProps) => JSX.Element;
/** Panel left open */
export declare const PanelLeftOpenIcon: (props: IconProps) => JSX.Element;
/** List filter */
export declare const ListFilterIcon: (props: IconProps) => JSX.Element;
/** Circle minus */
export declare const CircleMinusIcon: (props: IconProps) => JSX.Element;
/** Asterisk */
export declare const AsteriskIcon: (props: IconProps) => JSX.Element;
/** Power */
export declare const PowerIcon: (props: IconProps) => JSX.Element;
/** Infinity */
export declare const InfinityIcon: (props: IconProps) => JSX.Element;
/** List tree */
export declare const ListTreeIcon: (props: IconProps) => JSX.Element;
/** List todo */
export declare const ListTodoIcon: (props: IconProps) => JSX.Element;
/** Message square plus */
export declare const MessageSquarePlusIcon: (props: IconProps) => JSX.Element;
/** Bell dot */
export declare const BellDotIcon: (props: IconProps) => JSX.Element;
/** Headset */
export declare const HeadsetIcon: (props: IconProps) => JSX.Element;
/** Radio */
export declare const RadioIcon: (props: IconProps) => JSX.Element;
/** Contact */
export declare const ContactIcon: (props: IconProps) => JSX.Element;
/** User cog */
export declare const UserCogIcon: (props: IconProps) => JSX.Element;
/** Frown */
export declare const FrownIcon: (props: IconProps) => JSX.Element;
/** Accessibility */
export declare const AccessibilityIcon: (props: IconProps) => JSX.Element;
/** File json */
export declare const FileJsonIcon: (props: IconProps) => JSX.Element;
/** Folder kanban */
export declare const FolderKanbanIcon: (props: IconProps) => JSX.Element;
/** Clipboard list */
export declare const ClipboardListIcon: (props: IconProps) => JSX.Element;
/** Clipboard paste */
export declare const ClipboardPasteIcon: (props: IconProps) => JSX.Element;
/** Scroll text */
export declare const ScrollTextIcon: (props: IconProps) => JSX.Element;
/** Notebook pen */
export declare const NotebookPenIcon: (props: IconProps) => JSX.Element;
/** Library */
export declare const LibraryIcon: (props: IconProps) => JSX.Element;
/** Archive restore */
export declare const ArchiveRestoreIcon: (props: IconProps) => JSX.Element;
/** Images */
export declare const ImagesIcon: (props: IconProps) => JSX.Element;
/** Image off */
export declare const ImageOffIcon: (props: IconProps) => JSX.Element;
/** Pen tool */
export declare const PenToolIcon: (props: IconProps) => JSX.Element;
/** Pipette */
export declare const PipetteIcon: (props: IconProps) => JSX.Element;
/** Ruler */
export declare const RulerIcon: (props: IconProps) => JSX.Element;
/** Paintbrush */
export declare const PaintbrushIcon: (props: IconProps) => JSX.Element;
/** Component */
export declare const ComponentIcon: (props: IconProps) => JSX.Element;
/** Shapes */
export declare const ShapesIcon: (props: IconProps) => JSX.Element;
/** Git fork */
export declare const GitForkIcon: (props: IconProps) => JSX.Element;
/** Split */
export declare const SplitIcon: (props: IconProps) => JSX.Element;
/** Route */
export declare const RouteIcon: (props: IconProps) => JSX.Element;
/** Flask conical */
export declare const FlaskConicalIcon: (props: IconProps) => JSX.Element;
/** Unplug */
export declare const UnplugIcon: (props: IconProps) => JSX.Element;
/** Radar */
export declare const RadarIcon: (props: IconProps) => JSX.Element;
/** Signal */
export declare const SignalIcon: (props: IconProps) => JSX.Element;
/** Sigma */
export declare const SigmaIcon: (props: IconProps) => JSX.Element;
/** Badge percent */
export declare const BadgePercentIcon: (props: IconProps) => JSX.Element;
/** Hand coins */
export declare const HandCoinsIcon: (props: IconProps) => JSX.Element;
/** Boxes */
export declare const BoxesIcon: (props: IconProps) => JSX.Element;
/** Package open */
export declare const PackageOpenIcon: (props: IconProps) => JSX.Element;
/** Cookie */
export declare const CookieIcon: (props: IconProps) => JSX.Element;
/** Shield off */
export declare const ShieldOffIcon: (props: IconProps) => JSX.Element;
/** Telescope */
export declare const TelescopeIcon: (props: IconProps) => JSX.Element;
/** Stamp */
export declare const StampIcon: (props: IconProps) => JSX.Element;
/** Sprout */
export declare const SproutIcon: (props: IconProps) => JSX.Element;
/** Party popper */
export declare const PartyPopperIcon: (props: IconProps) => JSX.Element;
/** Heart pulse */
export declare const HeartPulseIcon: (props: IconProps) => JSX.Element;
/** Umbrella */
export declare const UmbrellaIcon: (props: IconProps) => JSX.Element;
/** Thermometer */
export declare const ThermometerIcon: (props: IconProps) => JSX.Element;
/** Cloud sun */
export declare const CloudSunIcon: (props: IconProps) => JSX.Element;
/** Calendar clock */
export declare const CalendarClockIcon: (props: IconProps) => JSX.Element;
/** Crosshair */
export declare const CrosshairIcon: (props: IconProps) => JSX.Element;
/** Tv */
export declare const TvIcon: (props: IconProps) => JSX.Element;
/** Bluetooth */
export declare const BluetoothIcon: (props: IconProps) => JSX.Element;
/** Bot message square */
export declare const BotMessageSquareIcon: (props: IconProps) => JSX.Element;
/** Brain circuit */
export declare const BrainCircuitIcon: (props: IconProps) => JSX.Element;
/** Audio lines */
export declare const AudioLinesIcon: (props: IconProps) => JSX.Element;
/** Spell check */
export declare const SpellCheckIcon: (props: IconProps) => JSX.Element;
/** Variable */
export declare const VariableIcon: (props: IconProps) => JSX.Element;
/** Container */
export declare const ContainerIcon: (props: IconProps) => JSX.Element;
/** Git compare */
export declare const GitCompareIcon: (props: IconProps) => JSX.Element;
/** Message circle more */
export declare const MessageCircleMoreIcon: (props: IconProps) => JSX.Element;
/** Message circle question */
export declare const MessageCircleQuestionIcon: (props: IconProps) => JSX.Element;
/** Mail check */
export declare const MailCheckIcon: (props: IconProps) => JSX.Element;
/** Phone incoming */
export declare const PhoneIncomingIcon: (props: IconProps) => JSX.Element;
/** File down */
export declare const FileDownIcon: (props: IconProps) => JSX.Element;
/** File up */
export declare const FileUpIcon: (props: IconProps) => JSX.Element;
/** File lock */
export declare const FileLockIcon: (props: IconProps) => JSX.Element;
/** Image up */
export declare const ImageUpIcon: (props: IconProps) => JSX.Element;
/** Mouse pointer click */
export declare const MousePointerClickIcon: (props: IconProps) => JSX.Element;
/** Pin off */
export declare const PinOffIcon: (props: IconProps) => JSX.Element;
/** Bookmark plus */
export declare const BookmarkPlusIcon: (props: IconProps) => JSX.Element;
/** Scan line */
export declare const ScanLineIcon: (props: IconProps) => JSX.Element;
/** Focus */
export declare const FocusIcon: (props: IconProps) => JSX.Element;
/** Locate */
export declare const LocateIcon: (props: IconProps) => JSX.Element;
/** Delete */
export declare const DeleteIcon: (props: IconProps) => JSX.Element;
/** Sun moon */
export declare const SunMoonIcon: (props: IconProps) => JSX.Element;
/** Moon star */
export declare const MoonStarIcon: (props: IconProps) => JSX.Element;
/** Chart candlestick */
export declare const ChartCandlestickIcon: (props: IconProps) => JSX.Element;
/** Chart scatter */
export declare const ChartScatterIcon: (props: IconProps) => JSX.Element;
/** Tags */
export declare const TagsIcon: (props: IconProps) => JSX.Element;
/** Ticket percent */
export declare const TicketPercentIcon: (props: IconProps) => JSX.Element;
/** Shirt */
export declare const ShirtIcon: (props: IconProps) => JSX.Element;
/** Warehouse */
export declare const WarehouseIcon: (props: IconProps) => JSX.Element;
/** Monitor smartphone */
export declare const MonitorSmartphoneIcon: (props: IconProps) => JSX.Element;
/** Webcam */
export declare const WebcamIcon: (props: IconProps) => JSX.Element;
/** Router */
export declare const RouterIcon: (props: IconProps) => JSX.Element;
/** Battery charging */
export declare const BatteryChargingIcon: (props: IconProps) => JSX.Element;
/** Plug zap */
export declare const PlugZapIcon: (props: IconProps) => JSX.Element;
/** Hammer */
export declare const HammerIcon: (props: IconProps) => JSX.Element;
/** Presentation */
export declare const PresentationIcon: (props: IconProps) => JSX.Element;
/** Clapperboard */
export declare const ClapperboardIcon: (props: IconProps) => JSX.Element;
/** Milestone */
export declare const MilestoneIcon: (props: IconProps) => JSX.Element;
/** Signpost */
export declare const SignpostIcon: (props: IconProps) => JSX.Element;
/** Glasses */
export declare const GlassesIcon: (props: IconProps) => JSX.Element;
/** Gamepad */
export declare const GamepadIcon: (props: IconProps) => JSX.Element;
/** Dice */
export declare const DiceIcon: (props: IconProps) => JSX.Element;
/** Bed */
export declare const BedIcon: (props: IconProps) => JSX.Element;
/** Utensils */
export declare const UtensilsIcon: (props: IconProps) => JSX.Element;
/** Calendar range */
export declare const CalendarRangeIcon: (props: IconProps) => JSX.Element;
/** User search */
export declare const UserSearchIcon: (props: IconProps) => JSX.Element;
/** Hand heart */
export declare const HandHeartIcon: (props: IconProps) => JSX.Element;
/** Dumbbell */
export declare const DumbbellIcon: (props: IconProps) => JSX.Element;
/** Stethoscope */
export declare const StethoscopeIcon: (props: IconProps) => JSX.Element;
/** Pill */
export declare const PillIcon: (props: IconProps) => JSX.Element;
/** Paw print */
export declare const PawPrintIcon: (props: IconProps) => JSX.Element;
/** Train */
export declare const TrainIcon: (props: IconProps) => JSX.Element;
/** Bike */
export declare const BikeIcon: (props: IconProps) => JSX.Element;
/** Cloud off */
export declare const CloudOffIcon: (props: IconProps) => JSX.Element;
/** Cloud lightning */
export declare const CloudLightningIcon: (props: IconProps) => JSX.Element;
/** Wind */
export declare const WindIcon: (props: IconProps) => JSX.Element;
/** Flower */
export declare const FlowerIcon: (props: IconProps) => JSX.Element;
/** Mountain */
export declare const MountainIcon: (props: IconProps) => JSX.Element;
/** Palmtree */
export declare const PalmtreeIcon: (props: IconProps) => JSX.Element;
/** Heading 1 */
export declare const Heading1Icon: (props: IconProps) => JSX.Element;
/** Heading 2 */
export declare const Heading2Icon: (props: IconProps) => JSX.Element;
/** Pilcrow */
export declare const PilcrowIcon: (props: IconProps) => JSX.Element;
/** Indent */
export declare const IndentIcon: (props: IconProps) => JSX.Element;
/** Outdent */
export declare const OutdentIcon: (props: IconProps) => JSX.Element;
/** Align justify */
export declare const AlignJustifyIcon: (props: IconProps) => JSX.Element;
/** Wrap text */
export declare const WrapTextIcon: (props: IconProps) => JSX.Element;
/** Sync */
export declare const SyncIcon: (props: IconProps) => JSX.Element;
/** Share nodes */
export declare const ShareNodesIcon: (props: IconProps) => JSX.Element;
/** Arrow down to line */
export declare const ArrowDownToLineIcon: (props: IconProps) => JSX.Element;
/** Arrow up from line */
export declare const ArrowUpFromLineIcon: (props: IconProps) => JSX.Element;
/** Move horizontal */
export declare const MoveHorizontalIcon: (props: IconProps) => JSX.Element;
/** Circle arrow right */
export declare const CircleArrowRightIcon: (props: IconProps) => JSX.Element;
/** Panel right close */
export declare const PanelRightCloseIcon: (props: IconProps) => JSX.Element;
/** Panel bottom */
export declare const PanelBottomIcon: (props: IconProps) => JSX.Element;
/** Zap off */
export declare const ZapOffIcon: (props: IconProps) => JSX.Element;
/** Mail plus */
export declare const MailPlusIcon: (props: IconProps) => JSX.Element;
/** Mail x */
export declare const MailXIcon: (props: IconProps) => JSX.Element;
/** Bell plus */
export declare const BellPlusIcon: (props: IconProps) => JSX.Element;
/** Phone outgoing */
export declare const PhoneOutgoingIcon: (props: IconProps) => JSX.Element;
/** Usb */
export declare const UsbIcon: (props: IconProps) => JSX.Element;
/** Speaker */
export declare const SpeakerIcon: (props: IconProps) => JSX.Element;
/** Projector */
export declare const ProjectorIcon: (props: IconProps) => JSX.Element;
/** Cast */
export declare const CastIcon: (props: IconProps) => JSX.Element;
/** Satellite dish */
export declare const SatelliteDishIcon: (props: IconProps) => JSX.Element;
/** File audio */
export declare const FileAudioIcon: (props: IconProps) => JSX.Element;
/** File video */
export declare const FileVideoIcon: (props: IconProps) => JSX.Element;
/** File archive */
export declare const FileArchiveIcon: (props: IconProps) => JSX.Element;
/** Folder input */
export declare const FolderInputIcon: (props: IconProps) => JSX.Element;
/** Folder search */
export declare const FolderSearchIcon: (props: IconProps) => JSX.Element;
/** Euro */
export declare const EuroIcon: (props: IconProps) => JSX.Element;
/** Indian rupee */
export declare const IndianRupeeIcon: (props: IconProps) => JSX.Element;
/** Pound sterling */
export declare const PoundSterlingIcon: (props: IconProps) => JSX.Element;
/** Bitcoin */
export declare const BitcoinIcon: (props: IconProps) => JSX.Element;
/** Circle dollar sign */
export declare const CircleDollarSignIcon: (props: IconProps) => JSX.Element;
/** Lock keyhole */
export declare const LockKeyholeIcon: (props: IconProps) => JSX.Element;
/** Shield question */
export declare const ShieldQuestionIcon: (props: IconProps) => JSX.Element;
/** User round plus */
export declare const UserRoundPlusIcon: (props: IconProps) => JSX.Element;
/** Footprints */
export declare const FootprintsIcon: (props: IconProps) => JSX.Element;
/** Code xml */
export declare const CodeXmlIcon: (props: IconProps) => JSX.Element;
/** Binary */
export declare const BinaryIcon: (props: IconProps) => JSX.Element;
/** Database zap */
export declare const DatabaseZapIcon: (props: IconProps) => JSX.Element;
/** Server cog */
export declare const ServerCogIcon: (props: IconProps) => JSX.Element;
/** Chart spline */
export declare const ChartSplineIcon: (props: IconProps) => JSX.Element;
/** Cursor */
export declare const CursorIcon: (props: IconProps) => JSX.Element;
/** Square dashed */
export declare const SquareDashedIcon: (props: IconProps) => JSX.Element;
/** Flip horizontal */
export declare const FlipHorizontalIcon: (props: IconProps) => JSX.Element;
/** Bus */
export declare const BusIcon: (props: IconProps) => JSX.Element;
/** Ship */
export declare const ShipIcon: (props: IconProps) => JSX.Element;
/** Anchor */
export declare const AnchorIcon: (props: IconProps) => JSX.Element;
/** Tent */
export declare const TentIcon: (props: IconProps) => JSX.Element;
/** Sunrise */
export declare const SunriseIcon: (props: IconProps) => JSX.Element;
/** Cloud snow */
export declare const CloudSnowIcon: (props: IconProps) => JSX.Element;
/** Rainbow */
export declare const RainbowIcon: (props: IconProps) => JSX.Element;
/** Waves */
export declare const WavesIcon: (props: IconProps) => JSX.Element;
/** Tree pine */
export declare const TreePineIcon: (props: IconProps) => JSX.Element;
/** Door open */
export declare const DoorOpenIcon: (props: IconProps) => JSX.Element;
/** Sofa */
export declare const SofaIcon: (props: IconProps) => JSX.Element;
/** Cake */
export declare const CakeIcon: (props: IconProps) => JSX.Element;
/** Feather */
export declare const FeatherIcon: (props: IconProps) => JSX.Element;
/** Panel top */
export declare const PanelTopIcon: (props: IconProps) => JSX.Element;
/** Picture in picture */
export declare const PictureInPictureIcon: (props: IconProps) => JSX.Element;
/** Grid 3x3 */
export declare const Grid3x3Icon: (props: IconProps) => JSX.Element;
/** Blocks */
export declare const BlocksIcon: (props: IconProps) => JSX.Element;
/** Scan search */
export declare const ScanSearchIcon: (props: IconProps) => JSX.Element;
/** Search x */
export declare const SearchXIcon: (props: IconProps) => JSX.Element;
/** Text cursor input */
export declare const TextCursorInputIcon: (props: IconProps) => JSX.Element;
/** Case sensitive */
export declare const CaseSensitiveIcon: (props: IconProps) => JSX.Element;
/** Captions */
export declare const CaptionsIcon: (props: IconProps) => JSX.Element;
/** Message square text */
export declare const MessageSquareTextIcon: (props: IconProps) => JSX.Element;
/** Heart off */
export declare const HeartOffIcon: (props: IconProps) => JSX.Element;
/** Power off */
export declare const PowerOffIcon: (props: IconProps) => JSX.Element;
/** Camera off */
export declare const CameraOffIcon: (props: IconProps) => JSX.Element;
/** Phone missed */
export declare const PhoneMissedIcon: (props: IconProps) => JSX.Element;
/** Calendar x */
export declare const CalendarXIcon: (props: IconProps) => JSX.Element;
/** Clock alert */
export declare const ClockAlertIcon: (props: IconProps) => JSX.Element;
/** User pen */
export declare const UserPenIcon: (props: IconProps) => JSX.Element;
/** Package check */
export declare const PackageCheckIcon: (props: IconProps) => JSX.Element;
/** Badge dollar sign */
export declare const BadgeDollarSignIcon: (props: IconProps) => JSX.Element;
/** Siren */
export declare const SirenIcon: (props: IconProps) => JSX.Element;
/** Circle play */
export declare const CirclePlayIcon: (props: IconProps) => JSX.Element;
/** Rewind */
export declare const RewindIcon: (props: IconProps) => JSX.Element;
/** Fast forward */
export declare const FastForwardIcon: (props: IconProps) => JSX.Element;
/** Disc */
export declare const DiscIcon: (props: IconProps) => JSX.Element;
/** Podcast */
export declare const PodcastIcon: (props: IconProps) => JSX.Element;
/** Mic vocal */
export declare const MicVocalIcon: (props: IconProps) => JSX.Element;
/** Brackets */
export declare const BracketsIcon: (props: IconProps) => JSX.Element;
/** Network */
export declare const NetworkIcon: (props: IconProps) => JSX.Element;
/** Chart gantt */
export declare const ChartGanttIcon: (props: IconProps) => JSX.Element;
/** Cable */
export declare const CableIcon: (props: IconProps) => JSX.Element;
/** Radio tower */
export declare const RadioTowerIcon: (props: IconProps) => JSX.Element;
/** Atom */
export declare const AtomIcon: (props: IconProps) => JSX.Element;
/** Corner down right */
export declare const CornerDownRightIcon: (props: IconProps) => JSX.Element;
/** Move vertical */
export declare const MoveVerticalIcon: (props: IconProps) => JSX.Element;
/** Triangle */
export declare const TriangleIcon: (props: IconProps) => JSX.Element;
/** Key square */
export declare const KeySquareIcon: (props: IconProps) => JSX.Element;
/** Meh */
export declare const MehIcon: (props: IconProps) => JSX.Element;
/** Baby */
export declare const BabyIcon: (props: IconProps) => JSX.Element;
/** Vote */
export declare const VoteIcon: (props: IconProps) => JSX.Element;
/** Syringe */
export declare const SyringeIcon: (props: IconProps) => JSX.Element;
/** Hospital */
export declare const HospitalIcon: (props: IconProps) => JSX.Element;
/** Lamp */
export declare const LampIcon: (props: IconProps) => JSX.Element;
/** Pizza */
export declare const PizzaIcon: (props: IconProps) => JSX.Element;
/** Wine */
export declare const WineIcon: (props: IconProps) => JSX.Element;
/** Ice cream */
export declare const IceCreamIcon: (props: IconProps) => JSX.Element;
/** Medal */
export declare const MedalIcon: (props: IconProps) => JSX.Element;
/** Swords */
export declare const SwordsIcon: (props: IconProps) => JSX.Element;
/** Factory */
export declare const FactoryIcon: (props: IconProps) => JSX.Element;
/** Construction */
export declare const ConstructionIcon: (props: IconProps) => JSX.Element;
/** Luggage */
export declare const LuggageIcon: (props: IconProps) => JSX.Element;
/** Fuel */
export declare const FuelIcon: (props: IconProps) => JSX.Element;
/** Earth */
export declare const EarthIcon: (props: IconProps) => JSX.Element;
/** Sunset */
export declare const SunsetIcon: (props: IconProps) => JSX.Element;
/** Cloud fog */
export declare const CloudFogIcon: (props: IconProps) => JSX.Element;
/** Droplets */
export declare const DropletsIcon: (props: IconProps) => JSX.Element;
/** Dog */
export declare const DogIcon: (props: IconProps) => JSX.Element;
/** Cat */
export declare const CatIcon: (props: IconProps) => JSX.Element;
/** Bird */
export declare const BirdIcon: (props: IconProps) => JSX.Element;
/** Fish */
export declare const FishIcon: (props: IconProps) => JSX.Element;
/** Shopping basket */
export declare const ShoppingBasketIcon: (props: IconProps) => JSX.Element;
/** Layout template */
export declare const LayoutTemplateIcon: (props: IconProps) => JSX.Element;
/** Layout list */
export declare const LayoutListIcon: (props: IconProps) => JSX.Element;
/** Rows */
export declare const RowsIcon: (props: IconProps) => JSX.Element;
/** Panel right open */
export declare const PanelRightOpenIcon: (props: IconProps) => JSX.Element;
/** Panel top close */
export declare const PanelTopCloseIcon: (props: IconProps) => JSX.Element;
/** Panel bottom close */
export declare const PanelBottomCloseIcon: (props: IconProps) => JSX.Element;
/** Gallery vertical end */
export declare const GalleryVerticalEndIcon: (props: IconProps) => JSX.Element;
/** Fold horizontal */
export declare const FoldHorizontalIcon: (props: IconProps) => JSX.Element;
/** Unfold horizontal */
export declare const UnfoldHorizontalIcon: (props: IconProps) => JSX.Element;
/** Fold vertical */
export declare const FoldVerticalIcon: (props: IconProps) => JSX.Element;
/** Unfold vertical */
export declare const UnfoldVerticalIcon: (props: IconProps) => JSX.Element;
/** Chevrons up */
export declare const ChevronsUpIcon: (props: IconProps) => JSX.Element;
/** Chevrons down */
export declare const ChevronsDownIcon: (props: IconProps) => JSX.Element;
/** Corner up left */
export declare const CornerUpLeftIcon: (props: IconProps) => JSX.Element;
/** Corner up right */
export declare const CornerUpRightIcon: (props: IconProps) => JSX.Element;
/** Circle arrow left */
export declare const CircleArrowLeftIcon: (props: IconProps) => JSX.Element;
/** Circle arrow up */
export declare const CircleArrowUpIcon: (props: IconProps) => JSX.Element;
/** Circle arrow down */
export declare const CircleArrowDownIcon: (props: IconProps) => JSX.Element;
/** Arrow right from line */
export declare const ArrowRightFromLineIcon: (props: IconProps) => JSX.Element;
/** Arrow right to line */
export declare const ArrowRightToLineIcon: (props: IconProps) => JSX.Element;
/** Heading 3 */
export declare const Heading3Icon: (props: IconProps) => JSX.Element;
/** Subscript */
export declare const SubscriptIcon: (props: IconProps) => JSX.Element;
/** Superscript */
export declare const SuperscriptIcon: (props: IconProps) => JSX.Element;
/** Regex */
export declare const RegexIcon: (props: IconProps) => JSX.Element;
/** Whole word */
export declare const WholeWordIcon: (props: IconProps) => JSX.Element;
/** Signature */
export declare const SignatureIcon: (props: IconProps) => JSX.Element;
/** Remove formatting */
export declare const RemoveFormattingIcon: (props: IconProps) => JSX.Element;
/** Baseline */
export declare const BaselineIcon: (props: IconProps) => JSX.Element;
/** Book open text */
export declare const BookOpenTextIcon: (props: IconProps) => JSX.Element;
/** Text quote */
export declare const TextQuoteIcon: (props: IconProps) => JSX.Element;
/** File x */
export declare const FileXIcon: (props: IconProps) => JSX.Element;
/** File warning */
export declare const FileWarningIcon: (props: IconProps) => JSX.Element;
/** Folder minus */
export declare const FolderMinusIcon: (props: IconProps) => JSX.Element;
/** Folder x */
export declare const FolderXIcon: (props: IconProps) => JSX.Element;
/** Folder lock */
export declare const FolderLockIcon: (props: IconProps) => JSX.Element;
/** Folder down */
export declare const FolderDownIcon: (props: IconProps) => JSX.Element;
/** Folder up */
export declare const FolderUpIcon: (props: IconProps) => JSX.Element;
/** Mail warning */
export declare const MailWarningIcon: (props: IconProps) => JSX.Element;
/** Mail search */
export declare const MailSearchIcon: (props: IconProps) => JSX.Element;
/** Message square off */
export declare const MessageSquareOffIcon: (props: IconProps) => JSX.Element;
/** Star off */
export declare const StarOffIcon: (props: IconProps) => JSX.Element;
/** Alarm clock off */
export declare const AlarmClockOffIcon: (props: IconProps) => JSX.Element;
/** Bookmark x */
export declare const BookmarkXIcon: (props: IconProps) => JSX.Element;
/** Bookmark minus */
export declare const BookmarkMinusIcon: (props: IconProps) => JSX.Element;
/** Lock keyhole open */
export declare const LockKeyholeOpenIcon: (props: IconProps) => JSX.Element;
/** Shield x */
export declare const ShieldXIcon: (props: IconProps) => JSX.Element;
/** Shield plus */
export declare const ShieldPlusIcon: (props: IconProps) => JSX.Element;
/** Scan eye */
export declare const ScanEyeIcon: (props: IconProps) => JSX.Element;
/** Badge x */
export declare const BadgeXIcon: (props: IconProps) => JSX.Element;
/** Badge info */
export declare const BadgeInfoIcon: (props: IconProps) => JSX.Element;
/** User round check */
export declare const UserRoundCheckIcon: (props: IconProps) => JSX.Element;
/** User round x */
export declare const UserRoundXIcon: (props: IconProps) => JSX.Element;
/** User round minus */
export declare const UserRoundMinusIcon: (props: IconProps) => JSX.Element;
/** User round search */
export declare const UserRoundSearchIcon: (props: IconProps) => JSX.Element;
/** Chart no axes combined */
export declare const ChartNoAxesCombinedIcon: (props: IconProps) => JSX.Element;
/** Database backup */
export declare const DatabaseBackupIcon: (props: IconProps) => JSX.Element;
/** Server off */
export declare const ServerOffIcon: (props: IconProps) => JSX.Element;
/** Circle percent */
export declare const CirclePercentIcon: (props: IconProps) => JSX.Element;
/** Japanese yen */
export declare const JapaneseYenIcon: (props: IconProps) => JSX.Element;
/** Vault */
export declare const VaultIcon: (props: IconProps) => JSX.Element;
/** Paint bucket */
export declare const PaintBucketIcon: (props: IconProps) => JSX.Element;
/** Hexagon */
export declare const HexagonIcon: (props: IconProps) => JSX.Element;
/** Octagon */
export declare const OctagonIcon: (props: IconProps) => JSX.Element;
/** Pentagon */
export declare const PentagonIcon: (props: IconProps) => JSX.Element;
/** Diamond */
export declare const DiamondIcon: (props: IconProps) => JSX.Element;
/** Flip vertical */
export declare const FlipVerticalIcon: (props: IconProps) => JSX.Element;
/** Blend */
export declare const BlendIcon: (props: IconProps) => JSX.Element;
/** Contrast */
export declare const ContrastIcon: (props: IconProps) => JSX.Element;
/** Bring to front */
export declare const BringToFrontIcon: (props: IconProps) => JSX.Element;
/** Send to back */
export declare const SendToBackIcon: (props: IconProps) => JSX.Element;
/** Git branch plus */
export declare const GitBranchPlusIcon: (props: IconProps) => JSX.Element;
/** Git commit vertical */
export declare const GitCommitVerticalIcon: (props: IconProps) => JSX.Element;
/** Bug off */
export declare const BugOffIcon: (props: IconProps) => JSX.Element;
/** Memory stick */
export declare const MemoryStickIcon: (props: IconProps) => JSX.Element;
/** Battery full */
export declare const BatteryFullIcon: (props: IconProps) => JSX.Element;
/** Battery warning */
export declare const BatteryWarningIcon: (props: IconProps) => JSX.Element;
/** Keyboard off */
export declare const KeyboardOffIcon: (props: IconProps) => JSX.Element;
/** Volume off */
export declare const VolumeOffIcon: (props: IconProps) => JSX.Element;
/** Repeat 1 */
export declare const Repeat1Icon: (props: IconProps) => JSX.Element;
/** Square play */
export declare const SquarePlayIcon: (props: IconProps) => JSX.Element;
/** List music */
export declare const ListMusicIcon: (props: IconProps) => JSX.Element;
/** List video */
export declare const ListVideoIcon: (props: IconProps) => JSX.Element;
/** Map pinned */
export declare const MapPinnedIcon: (props: IconProps) => JSX.Element;
/** Map pin off */
export declare const MapPinOffIcon: (props: IconProps) => JSX.Element;
/** Map pin plus */
export declare const MapPinPlusIcon: (props: IconProps) => JSX.Element;
/** Sailboat */
export declare const SailboatIcon: (props: IconProps) => JSX.Element;
/** Plane takeoff */
export declare const PlaneTakeoffIcon: (props: IconProps) => JSX.Element;
/** Plane landing */
export declare const PlaneLandingIcon: (props: IconProps) => JSX.Element;
/** Traffic cone */
export declare const TrafficConeIcon: (props: IconProps) => JSX.Element;
/** Lightbulb off */
export declare const LightbulbOffIcon: (props: IconProps) => JSX.Element;
/** Wheat */
export declare const WheatIcon: (props: IconProps) => JSX.Element;
/** Apple */
export declare const AppleIcon: (props: IconProps) => JSX.Element;
/** Cherry */
export declare const CherryIcon: (props: IconProps) => JSX.Element;
/** Carrot */
export declare const CarrotIcon: (props: IconProps) => JSX.Element;
/** Cup soda */
export declare const CupSodaIcon: (props: IconProps) => JSX.Element;
/** Cake slice */
export declare const CakeSliceIcon: (props: IconProps) => JSX.Element;
/** Bandage */
export declare const BandageIcon: (props: IconProps) => JSX.Element;
/** Bone */
export declare const BoneIcon: (props: IconProps) => JSX.Element;
/** Magnet */
export declare const MagnetIcon: (props: IconProps) => JSX.Element;
/** Ghost */
export declare const GhostIcon: (props: IconProps) => JSX.Element;
/** Panel top open */
export declare const PanelTopOpenIcon: (props: IconProps) => JSX.Element;
/** Panel bottom open */
export declare const PanelBottomOpenIcon: (props: IconProps) => JSX.Element;
/** Arrow left from line */
export declare const ArrowLeftFromLineIcon: (props: IconProps) => JSX.Element;
/** Arrow left to line */
export declare const ArrowLeftToLineIcon: (props: IconProps) => JSX.Element;
/** Arrow up to line */
export declare const ArrowUpToLineIcon: (props: IconProps) => JSX.Element;
/** Arrow down from line */
export declare const ArrowDownFromLineIcon: (props: IconProps) => JSX.Element;
/** Square x */
export declare const SquareXIcon: (props: IconProps) => JSX.Element;
/** Square plus */
export declare const SquarePlusIcon: (props: IconProps) => JSX.Element;
/** Square minus */
export declare const SquareMinusIcon: (props: IconProps) => JSX.Element;
/** Sliders vertical */
export declare const SlidersVerticalIcon: (props: IconProps) => JSX.Element;
/** Reply all */
export declare const ReplyAllIcon: (props: IconProps) => JSX.Element;
/** Voicemail */
export declare const VoicemailIcon: (props: IconProps) => JSX.Element;
/** Message circle plus */
export declare const MessageCirclePlusIcon: (props: IconProps) => JSX.Element;
/** Message circle x */
export declare const MessageCircleXIcon: (props: IconProps) => JSX.Element;
/** Message circle off */
export declare const MessageCircleOffIcon: (props: IconProps) => JSX.Element;
/** Megaphone off */
export declare const MegaphoneOffIcon: (props: IconProps) => JSX.Element;
/** Eye closed */
export declare const EyeClosedIcon: (props: IconProps) => JSX.Element;
/** Shield minus */
export declare const ShieldMinusIcon: (props: IconProps) => JSX.Element;
/** Shield ban */
export declare const ShieldBanIcon: (props: IconProps) => JSX.Element;
/** Scan barcode */
export declare const ScanBarcodeIcon: (props: IconProps) => JSX.Element;
/** File diff */
export declare const FileDiffIcon: (props: IconProps) => JSX.Element;
/** File pen */
export declare const FilePenIcon: (props: IconProps) => JSX.Element;
/** File clock */
export declare const FileClockIcon: (props: IconProps) => JSX.Element;
/** Folder output */
export declare const FolderOutputIcon: (props: IconProps) => JSX.Element;
/** Folder code */
export declare const FolderCodeIcon: (props: IconProps) => JSX.Element;
/** Archive x */
export declare const ArchiveXIcon: (props: IconProps) => JSX.Element;
/** Clipboard copy */
export declare const ClipboardCopyIcon: (props: IconProps) => JSX.Element;
/** Clipboard x */
export declare const ClipboardXIcon: (props: IconProps) => JSX.Element;
/** Text search */
export declare const TextSearchIcon: (props: IconProps) => JSX.Element;
/** List plus */
export declare const ListPlusIcon: (props: IconProps) => JSX.Element;
/** List x */
export declare const ListXIcon: (props: IconProps) => JSX.Element;
/** Circle user */
export declare const CircleUserIcon: (props: IconProps) => JSX.Element;
/** Square user */
export declare const SquareUserIcon: (props: IconProps) => JSX.Element;
/** Bot off */
export declare const BotOffIcon: (props: IconProps) => JSX.Element;
/** Message square code */
export declare const MessageSquareCodeIcon: (props: IconProps) => JSX.Element;
/** Diff */
export declare const DiffIcon: (props: IconProps) => JSX.Element;
/** Option */
export declare const OptionIcon: (props: IconProps) => JSX.Element;
/** Cloud alert */
export declare const CloudAlertIcon: (props: IconProps) => JSX.Element;
/** Hard drive download */
export declare const HardDriveDownloadIcon: (props: IconProps) => JSX.Element;
/** Hard drive upload */
export declare const HardDriveUploadIcon: (props: IconProps) => JSX.Element;
/** Cloudy */
export declare const CloudyIcon: (props: IconProps) => JSX.Element;
/** Battery medium */
export declare const BatteryMediumIcon: (props: IconProps) => JSX.Element;
/** Bluetooth off */
export declare const BluetoothOffIcon: (props: IconProps) => JSX.Element;
/** Airplay */
export declare const AirplayIcon: (props: IconProps) => JSX.Element;
/** Package plus */
export declare const PackagePlusIcon: (props: IconProps) => JSX.Element;
/** Package x */
export declare const PackageXIcon: (props: IconProps) => JSX.Element;
/** Package search */
export declare const PackageSearchIcon: (props: IconProps) => JSX.Element;
/** Ticket check */
export declare const TicketCheckIcon: (props: IconProps) => JSX.Element;
/** Frame */
export declare const FrameIcon: (props: IconProps) => JSX.Element;
/** Spline */
export declare const SplineIcon: (props: IconProps) => JSX.Element;
/** Swatch book */
export declare const SwatchBookIcon: (props: IconProps) => JSX.Element;
/** Scaling */
export declare const ScalingIcon: (props: IconProps) => JSX.Element;
/** Briefcase medical */
export declare const BriefcaseMedicalIcon: (props: IconProps) => JSX.Element;
/** Pill bottle */
export declare const PillBottleIcon: (props: IconProps) => JSX.Element;
/** Microscope */
export declare const MicroscopeIcon: (props: IconProps) => JSX.Element;
/** Gavel */
export declare const GavelIcon: (props: IconProps) => JSX.Element;
/** Door closed */
export declare const DoorClosedIcon: (props: IconProps) => JSX.Element;
/** Calendar off */
export declare const CalendarOffIcon: (props: IconProps) => JSX.Element;
/** Book marked */
export declare const BookMarkedIcon: (props: IconProps) => JSX.Element;
/** Drumstick */
export declare const DrumstickIcon: (props: IconProps) => JSX.Element;
/** App window mac */
export declare const AppWindowMacIcon: (props: IconProps) => JSX.Element;
/** Dock */
export declare const DockIcon: (props: IconProps) => JSX.Element;
/** Layout panel left */
export declare const LayoutPanelLeftIcon: (props: IconProps) => JSX.Element;
/** Layout panel top */
export declare const LayoutPanelTopIcon: (props: IconProps) => JSX.Element;
/** Panels top left */
export declare const PanelsTopLeftIcon: (props: IconProps) => JSX.Element;
/** Columns 3 */
export declare const Columns3Icon: (props: IconProps) => JSX.Element;
/** Grid 2x2 */
export declare const Grid2x2Icon: (props: IconProps) => JSX.Element;
/** Grip horizontal */
export declare const GripHorizontalIcon: (props: IconProps) => JSX.Element;
/** Separator horizontal */
export declare const SeparatorHorizontalIcon: (props: IconProps) => JSX.Element;
/** Separator vertical */
export declare const SeparatorVerticalIcon: (props: IconProps) => JSX.Element;
/** Fullscreen */
export declare const FullscreenIcon: (props: IconProps) => JSX.Element;
/** Shrink */
export declare const ShrinkIcon: (props: IconProps) => JSX.Element;
/** Chevron first */
export declare const ChevronFirstIcon: (props: IconProps) => JSX.Element;
/** Chevron last */
export declare const ChevronLastIcon: (props: IconProps) => JSX.Element;
/** Chevrons down up */
export declare const ChevronsDownUpIcon: (props: IconProps) => JSX.Element;
/** Circle chevron up */
export declare const CircleChevronUpIcon: (props: IconProps) => JSX.Element;
/** Circle chevron down */
export declare const CircleChevronDownIcon: (props: IconProps) => JSX.Element;
/** Circle chevron left */
export declare const CircleChevronLeftIcon: (props: IconProps) => JSX.Element;
/** Circle chevron right */
export declare const CircleChevronRightIcon: (props: IconProps) => JSX.Element;
/** Corner left down */
export declare const CornerLeftDownIcon: (props: IconProps) => JSX.Element;
/** Corner left up */
export declare const CornerLeftUpIcon: (props: IconProps) => JSX.Element;
/** Corner right down */
export declare const CornerRightDownIcon: (props: IconProps) => JSX.Element;
/** Corner right up */
export declare const CornerRightUpIcon: (props: IconProps) => JSX.Element;
/** Filter x */
export declare const FilterXIcon: (props: IconProps) => JSX.Element;
/** Search check */
export declare const SearchCheckIcon: (props: IconProps) => JSX.Element;
/** Search code */
export declare const SearchCodeIcon: (props: IconProps) => JSX.Element;
/** Search slash */
export declare const SearchSlashIcon: (props: IconProps) => JSX.Element;
/** Refresh ccw */
export declare const RefreshCcwIcon: (props: IconProps) => JSX.Element;
/** Refresh cw off */
export declare const RefreshCwOffIcon: (props: IconProps) => JSX.Element;
/** Arrow down a z */
export declare const ArrowDownAZIcon: (props: IconProps) => JSX.Element;
/** Arrow up a z */
export declare const ArrowUpAZIcon: (props: IconProps) => JSX.Element;
/** Arrow down 0 1 */
export declare const ArrowDown01Icon: (props: IconProps) => JSX.Element;
/** Git pull request closed */
export declare const GitPullRequestClosedIcon: (props: IconProps) => JSX.Element;
/** Git pull request draft */
export declare const GitPullRequestDraftIcon: (props: IconProps) => JSX.Element;
/** Git pull request create */
export declare const GitPullRequestCreateIcon: (props: IconProps) => JSX.Element;
/** Git graph */
export declare const GitGraphIcon: (props: IconProps) => JSX.Element;
/** Git compare arrows */
export declare const GitCompareArrowsIcon: (props: IconProps) => JSX.Element;
/** Bug play */
export declare const BugPlayIcon: (props: IconProps) => JSX.Element;
/** Server crash */
export declare const ServerCrashIcon: (props: IconProps) => JSX.Element;
/** Cloud cog */
export declare const CloudCogIcon: (props: IconProps) => JSX.Element;
/** Webhook off */
export declare const WebhookOffIcon: (props: IconProps) => JSX.Element;
/** Logs */
export declare const LogsIcon: (props: IconProps) => JSX.Element;
/** Parentheses */
export declare const ParenthesesIcon: (props: IconProps) => JSX.Element;
/** Square code */
export declare const SquareCodeIcon: (props: IconProps) => JSX.Element;
/** Square function */
export declare const SquareFunctionIcon: (props: IconProps) => JSX.Element;
/** Square slash */
export declare const SquareSlashIcon: (props: IconProps) => JSX.Element;
/** Square arrow right */
export declare const SquareArrowRightIcon: (props: IconProps) => JSX.Element;
/** Square split horizontal */
export declare const SquareSplitHorizontalIcon: (props: IconProps) => JSX.Element;
/** Square split vertical */
export declare const SquareSplitVerticalIcon: (props: IconProps) => JSX.Element;
/** Equal */
export declare const EqualIcon: (props: IconProps) => JSX.Element;
/** Copy check */
export declare const CopyCheckIcon: (props: IconProps) => JSX.Element;
/** Copy plus */
export declare const CopyPlusIcon: (props: IconProps) => JSX.Element;
/** Copy x */
export declare const CopyXIcon: (props: IconProps) => JSX.Element;
/** Copy minus */
export declare const CopyMinusIcon: (props: IconProps) => JSX.Element;
/** Clipboard plus */
export declare const ClipboardPlusIcon: (props: IconProps) => JSX.Element;
/** Clipboard minus */
export declare const ClipboardMinusIcon: (props: IconProps) => JSX.Element;
/** Clipboard pen */
export declare const ClipboardPenIcon: (props: IconProps) => JSX.Element;
/** File terminal */
export declare const FileTerminalIcon: (props: IconProps) => JSX.Element;
/** File cog */
export declare const FileCogIcon: (props: IconProps) => JSX.Element;
/** File key */
export declare const FileKeyIcon: (props: IconProps) => JSX.Element;
/** File input */
export declare const FileInputIcon: (props: IconProps) => JSX.Element;
/** File output */
export declare const FileOutputIcon: (props: IconProps) => JSX.Element;
/** File stack */
export declare const FileStackIcon: (props: IconProps) => JSX.Element;
/** File type */
export declare const FileTypeIcon: (props: IconProps) => JSX.Element;
/** File question */
export declare const FileQuestionIcon: (props: IconProps) => JSX.Element;
/** File heart */
export declare const FileHeartIcon: (props: IconProps) => JSX.Element;
/** Folder git */
export declare const FolderGitIcon: (props: IconProps) => JSX.Element;
/** Folder cog */
export declare const FolderCogIcon: (props: IconProps) => JSX.Element;
/** Folder sync */
export declare const FolderSyncIcon: (props: IconProps) => JSX.Element;
/** Folder tree */
export declare const FolderTreeIcon: (props: IconProps) => JSX.Element;
/** Folder clock */
export declare const FolderClockIcon: (props: IconProps) => JSX.Element;
/** Folder archive */
export declare const FolderArchiveIcon: (props: IconProps) => JSX.Element;
/** Folder key */
export declare const FolderKeyIcon: (props: IconProps) => JSX.Element;
/** Folders */
export declare const FoldersIcon: (props: IconProps) => JSX.Element;
/** Table of contents */
export declare const TableOfContentsIcon: (props: IconProps) => JSX.Element;
/** Table properties */
export declare const TablePropertiesIcon: (props: IconProps) => JSX.Element;
/** Table cells merge */
export declare const TableCellsMergeIcon: (props: IconProps) => JSX.Element;
/** Table cells split */
export declare const TableCellsSplitIcon: (props: IconProps) => JSX.Element;
/** Table columns split */
export declare const TableColumnsSplitIcon: (props: IconProps) => JSX.Element;
/** Table rows split */
export declare const TableRowsSplitIcon: (props: IconProps) => JSX.Element;
/** List check */
export declare const ListCheckIcon: (props: IconProps) => JSX.Element;
/** List collapse */
export declare const ListCollapseIcon: (props: IconProps) => JSX.Element;
/** List filter plus */
export declare const ListFilterPlusIcon: (props: IconProps) => JSX.Element;
/** List minus */
export declare const ListMinusIcon: (props: IconProps) => JSX.Element;
/** Replace */
export declare const ReplaceIcon: (props: IconProps) => JSX.Element;
/** Heading 4 */
export declare const Heading4Icon: (props: IconProps) => JSX.Element;
/** Divide */
export declare const DivideIcon: (props: IconProps) => JSX.Element;
/** Text cursor */
export declare const TextCursorIcon: (props: IconProps) => JSX.Element;
/** Text select */
export declare const TextSelectIcon: (props: IconProps) => JSX.Element;
/** A arrow up */
export declare const AArrowUpIcon: (props: IconProps) => JSX.Element;
/** A arrow down */
export declare const AArrowDownIcon: (props: IconProps) => JSX.Element;
/** Case upper */
export declare const CaseUpperIcon: (props: IconProps) => JSX.Element;
/** Case lower */
export declare const CaseLowerIcon: (props: IconProps) => JSX.Element;
/** Notebook */
export declare const NotebookIcon: (props: IconProps) => JSX.Element;
/** Notebook text */
export declare const NotebookTextIcon: (props: IconProps) => JSX.Element;
/** Book open check */
export declare const BookOpenCheckIcon: (props: IconProps) => JSX.Element;
/** Pencil off */
export declare const PencilOffIcon: (props: IconProps) => JSX.Element;
/** Save off */
export declare const SaveOffIcon: (props: IconProps) => JSX.Element;
/** Copyright */
export declare const CopyrightIcon: (props: IconProps) => JSX.Element;
/** Equal not */
export declare const EqualNotIcon: (props: IconProps) => JSX.Element;
/** Mail minus */
export declare const MailMinusIcon: (props: IconProps) => JSX.Element;
/** Mail question */
export declare const MailQuestionIcon: (props: IconProps) => JSX.Element;
/** Mailbox */
export declare const MailboxIcon: (props: IconProps) => JSX.Element;
/** Mails */
export declare const MailsIcon: (props: IconProps) => JSX.Element;
/** Bell minus */
export declare const BellMinusIcon: (props: IconProps) => JSX.Element;
/** Message square more */
export declare const MessageSquareMoreIcon: (props: IconProps) => JSX.Element;
/** Message square dot */
export declare const MessageSquareDotIcon: (props: IconProps) => JSX.Element;
/** Message square x */
export declare const MessageSquareXIcon: (props: IconProps) => JSX.Element;
/** Message square warning */
export declare const MessageSquareWarningIcon: (props: IconProps) => JSX.Element;
/** Message square heart */
export declare const MessageSquareHeartIcon: (props: IconProps) => JSX.Element;
/** Message square reply */
export declare const MessageSquareReplyIcon: (props: IconProps) => JSX.Element;
/** Message square share */
export declare const MessageSquareShareIcon: (props: IconProps) => JSX.Element;
/** Message circle code */
export declare const MessageCircleCodeIcon: (props: IconProps) => JSX.Element;
/** Message circle heart */
export declare const MessageCircleHeartIcon: (props: IconProps) => JSX.Element;
/** User round cog */
export declare const UserRoundCogIcon: (props: IconProps) => JSX.Element;
/** User round pen */
export declare const UserRoundPenIcon: (props: IconProps) => JSX.Element;
/** Smile plus */
export declare const SmilePlusIcon: (props: IconProps) => JSX.Element;
/** Laugh */
export declare const LaughIcon: (props: IconProps) => JSX.Element;
/** Shield half */
export declare const ShieldHalfIcon: (props: IconProps) => JSX.Element;
/** Shield ellipsis */
export declare const ShieldEllipsisIcon: (props: IconProps) => JSX.Element;
/** Globe lock */
export declare const GlobeLockIcon: (props: IconProps) => JSX.Element;
/** Scan qr code */
export declare const ScanQrCodeIcon: (props: IconProps) => JSX.Element;
/** Scan text */
export declare const ScanTextIcon: (props: IconProps) => JSX.Element;
/** Badge */
export declare const BadgeIcon: (props: IconProps) => JSX.Element;
/** Badge plus */
export declare const BadgePlusIcon: (props: IconProps) => JSX.Element;
/** Badge help */
export declare const BadgeHelpIcon: (props: IconProps) => JSX.Element;
/** Octagon x */
export declare const OctagonXIcon: (props: IconProps) => JSX.Element;
/** Circle ellipsis */
export declare const CircleEllipsisIcon: (props: IconProps) => JSX.Element;
/** Chart column increasing */
export declare const ChartColumnIncreasingIcon: (props: IconProps) => JSX.Element;
/** Chart column decreasing */
export declare const ChartColumnDecreasingIcon: (props: IconProps) => JSX.Element;
/** Chart column stacked */
export declare const ChartColumnStackedIcon: (props: IconProps) => JSX.Element;
/** Chart bar increasing */
export declare const ChartBarIncreasingIcon: (props: IconProps) => JSX.Element;
/** Chart bar decreasing */
export declare const ChartBarDecreasingIcon: (props: IconProps) => JSX.Element;
/** Trending up down */
export declare const TrendingUpDownIcon: (props: IconProps) => JSX.Element;
/** File chart column */
export declare const FileChartColumnIcon: (props: IconProps) => JSX.Element;
/** File chart line */
export declare const FileChartLineIcon: (props: IconProps) => JSX.Element;
/** File chart pie */
export declare const FileChartPieIcon: (props: IconProps) => JSX.Element;
/** Wallet cards */
export declare const WalletCardsIcon: (props: IconProps) => JSX.Element;
/** Circle power */
export declare const CirclePowerIcon: (props: IconProps) => JSX.Element;
/** Currency */
export declare const CurrencyIcon: (props: IconProps) => JSX.Element;
/** Package minus */
export declare const PackageMinusIcon: (props: IconProps) => JSX.Element;
/** Ticket plus */
export declare const TicketPlusIcon: (props: IconProps) => JSX.Element;
/** Ticket x */
export declare const TicketXIcon: (props: IconProps) => JSX.Element;
/** Tickets */
export declare const TicketsIcon: (props: IconProps) => JSX.Element;
/** Calendar search */
export declare const CalendarSearchIcon: (props: IconProps) => JSX.Element;
/** Calendar sync */
export declare const CalendarSyncIcon: (props: IconProps) => JSX.Element;
/** Calendar cog */
export declare const CalendarCogIcon: (props: IconProps) => JSX.Element;
/** Calendar minus */
export declare const CalendarMinusIcon: (props: IconProps) => JSX.Element;
/** Timer off */
export declare const TimerOffIcon: (props: IconProps) => JSX.Element;
/** Timer reset */
export declare const TimerResetIcon: (props: IconProps) => JSX.Element;
/** Screen share */
export declare const ScreenShareIcon: (props: IconProps) => JSX.Element;
/** Screen share off */
export declare const ScreenShareOffIcon: (props: IconProps) => JSX.Element;
/** Monitor check */
export declare const MonitorCheckIcon: (props: IconProps) => JSX.Element;
/** Monitor off */
export declare const MonitorOffIcon: (props: IconProps) => JSX.Element;
/** Monitor play */
export declare const MonitorPlayIcon: (props: IconProps) => JSX.Element;
/** Monitor cog */
export declare const MonitorCogIcon: (props: IconProps) => JSX.Element;
/** Headphone off */
export declare const HeadphoneOffIcon: (props: IconProps) => JSX.Element;
/** Captions off */
export declare const CaptionsOffIcon: (props: IconProps) => JSX.Element;
/** Audio waveform */
export declare const AudioWaveformIcon: (props: IconProps) => JSX.Element;
/** Switch camera */
export declare const SwitchCameraIcon: (props: IconProps) => JSX.Element;
/** Aperture */
export declare const ApertureIcon: (props: IconProps) => JSX.Element;
/** Image down */
export declare const ImageDownIcon: (props: IconProps) => JSX.Element;
/** Image play */
export declare const ImagePlayIcon: (props: IconProps) => JSX.Element;
/** Gallery horizontal */
export declare const GalleryHorizontalIcon: (props: IconProps) => JSX.Element;
/** Step back */
export declare const StepBackIcon: (props: IconProps) => JSX.Element;
/** Step forward */
export declare const StepForwardIcon: (props: IconProps) => JSX.Element;
/** Gallery thumbnails */
export declare const GalleryThumbnailsIcon: (props: IconProps) => JSX.Element;
/** Smartphone charging */
export declare const SmartphoneChargingIcon: (props: IconProps) => JSX.Element;
/** Smartphone nfc */
export declare const SmartphoneNfcIcon: (props: IconProps) => JSX.Element;
/** Tablet smartphone */
export declare const TabletSmartphoneIcon: (props: IconProps) => JSX.Element;
/** Vibrate */
export declare const VibrateIcon: (props: IconProps) => JSX.Element;
/** Vibrate off */
export declare const VibrateOffIcon: (props: IconProps) => JSX.Element;
/** Bluetooth connected */
export declare const BluetoothConnectedIcon: (props: IconProps) => JSX.Element;
/** Battery plus */
export declare const BatteryPlusIcon: (props: IconProps) => JSX.Element;
/** Lasso */
export declare const LassoIcon: (props: IconProps) => JSX.Element;
/** Brush */
export declare const BrushIcon: (props: IconProps) => JSX.Element;
/** Paint roller */
export declare const PaintRollerIcon: (props: IconProps) => JSX.Element;
/** Pencil ruler */
export declare const PencilRulerIcon: (props: IconProps) => JSX.Element;
/** Group */
export declare const GroupIcon: (props: IconProps) => JSX.Element;
/** Ungroup */
export declare const UngroupIcon: (props: IconProps) => JSX.Element;
/** Combine */
export declare const CombineIcon: (props: IconProps) => JSX.Element;
/** Align start horizontal */
export declare const AlignStartHorizontalIcon: (props: IconProps) => JSX.Element;
/** Align center horizontal */
export declare const AlignCenterHorizontalIcon: (props: IconProps) => JSX.Element;
/** Align end horizontal */
export declare const AlignEndHorizontalIcon: (props: IconProps) => JSX.Element;
/** Align start vertical */
export declare const AlignStartVerticalIcon: (props: IconProps) => JSX.Element;
/** Align center vertical */
export declare const AlignCenterVerticalIcon: (props: IconProps) => JSX.Element;
/** Align end vertical */
export declare const AlignEndVerticalIcon: (props: IconProps) => JSX.Element;
/** Heart crack */
export declare const HeartCrackIcon: (props: IconProps) => JSX.Element;
/** House wifi */
export declare const HouseWifiIcon: (props: IconProps) => JSX.Element;
/** House plus */
export declare const HousePlusIcon: (props: IconProps) => JSX.Element;
/** Map pin check */
export declare const MapPinCheckIcon: (props: IconProps) => JSX.Element;
/** Map pin x */
export declare const MapPinXIcon: (props: IconProps) => JSX.Element;
/** Map pin house */
export declare const MapPinHouseIcon: (props: IconProps) => JSX.Element;
/** Locate off */
export declare const LocateOffIcon: (props: IconProps) => JSX.Element;
/** Waypoints */
export declare const WaypointsIcon: (props: IconProps) => JSX.Element;
/** Cloud moon */
export declare const CloudMoonIcon: (props: IconProps) => JSX.Element;
/** Cloud drizzle */
export declare const CloudDrizzleIcon: (props: IconProps) => JSX.Element;
/** Flag off */
export declare const FlagOffIcon: (props: IconProps) => JSX.Element;
/** Recycle */
export declare const RecycleIcon: (props: IconProps) => JSX.Element;
/** Brain cog */
export declare const BrainCogIcon: (props: IconProps) => JSX.Element;
/** Square arrow left */
export declare const SquareArrowLeftIcon: (props: IconProps) => JSX.Element;
/** Square arrow up */
export declare const SquareArrowUpIcon: (props: IconProps) => JSX.Element;
/** Square arrow down */
export declare const SquareArrowDownIcon: (props: IconProps) => JSX.Element;
/** Square arrow up right */
export declare const SquareArrowUpRightIcon: (props: IconProps) => JSX.Element;
/** Square chevron left */
export declare const SquareChevronLeftIcon: (props: IconProps) => JSX.Element;
/** Square chevron right */
export declare const SquareChevronRightIcon: (props: IconProps) => JSX.Element;
/** Square chevron up */
export declare const SquareChevronUpIcon: (props: IconProps) => JSX.Element;
/** Square chevron down */
export declare const SquareChevronDownIcon: (props: IconProps) => JSX.Element;
/** Square menu */
export declare const SquareMenuIcon: (props: IconProps) => JSX.Element;
/** Square activity */
export declare const SquareActivityIcon: (props: IconProps) => JSX.Element;
/** Square mouse pointer */
export declare const SquareMousePointerIcon: (props: IconProps) => JSX.Element;
/** Square power */
export declare const SquarePowerIcon: (props: IconProps) => JSX.Element;
/** Rows 3 */
export declare const Rows3Icon: (props: IconProps) => JSX.Element;
/** Chevrons left right */
export declare const ChevronsLeftRightIcon: (props: IconProps) => JSX.Element;
/** Chevrons right left */
export declare const ChevronsRightLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow down z a */
export declare const ArrowDownZAIcon: (props: IconProps) => JSX.Element;
/** Arrow up z a */
export declare const ArrowUpZAIcon: (props: IconProps) => JSX.Element;
/** Arrow up 0 1 */
export declare const ArrowUp01Icon: (props: IconProps) => JSX.Element;
/** Arrow down 1 0 */
export declare const ArrowDown10Icon: (props: IconProps) => JSX.Element;
/** Import */
export declare const ImportIcon: (props: IconProps) => JSX.Element;
/** Arrow big up */
export declare const ArrowBigUpIcon: (props: IconProps) => JSX.Element;
/** Arrow big right */
export declare const ArrowBigRightIcon: (props: IconProps) => JSX.Element;
/** Arrow big down */
export declare const ArrowBigDownIcon: (props: IconProps) => JSX.Element;
/** Arrow big left */
export declare const ArrowBigLeftIcon: (props: IconProps) => JSX.Element;
/** Save all */
export declare const SaveAllIcon: (props: IconProps) => JSX.Element;
/** Wifi high */
export declare const WifiHighIcon: (props: IconProps) => JSX.Element;
/** Wifi low */
export declare const WifiLowIcon: (props: IconProps) => JSX.Element;
/** Wifi zero */
export declare const WifiZeroIcon: (props: IconProps) => JSX.Element;
/** Signal high */
export declare const SignalHighIcon: (props: IconProps) => JSX.Element;
/** Signal medium */
export declare const SignalMediumIcon: (props: IconProps) => JSX.Element;
/** Signal low */
export declare const SignalLowIcon: (props: IconProps) => JSX.Element;
/** Signal zero */
export declare const SignalZeroIcon: (props: IconProps) => JSX.Element;
/** Battery low */
export declare const BatteryLowIcon: (props: IconProps) => JSX.Element;
/** File scan */
export declare const FileScanIcon: (props: IconProps) => JSX.Element;
/** File sliders */
export declare const FileSlidersIcon: (props: IconProps) => JSX.Element;
/** File symlink */
export declare const FileSymlinkIcon: (props: IconProps) => JSX.Element;
/** File user */
export declare const FileUserIcon: (props: IconProps) => JSX.Element;
/** Folder pen */
export declare const FolderPenIcon: (props: IconProps) => JSX.Element;
/** Folder symlink */
export declare const FolderSymlinkIcon: (props: IconProps) => JSX.Element;
/** Folder heart */
export declare const FolderHeartIcon: (props: IconProps) => JSX.Element;
/** Message square quote */
export declare const MessageSquareQuoteIcon: (props: IconProps) => JSX.Element;
/** Message square diff */
export declare const MessageSquareDiffIcon: (props: IconProps) => JSX.Element;
/** Message square lock */
export declare const MessageSquareLockIcon: (props: IconProps) => JSX.Element;
/** A large small */
export declare const ALargeSmallIcon: (props: IconProps) => JSX.Element;
/** Heading 5 */
export declare const Heading5Icon: (props: IconProps) => JSX.Element;
/** Heading 6 */
export declare const Heading6Icon: (props: IconProps) => JSX.Element;
/** List start */
export declare const ListStartIcon: (props: IconProps) => JSX.Element;
/** List end */
export declare const ListEndIcon: (props: IconProps) => JSX.Element;
/** List restart */
export declare const ListRestartIcon: (props: IconProps) => JSX.Element;
/** Replace all */
export declare const ReplaceAllIcon: (props: IconProps) => JSX.Element;
/** Handshake */
export declare const HandshakeIcon: (props: IconProps) => JSX.Element;
/** Heart handshake */
export declare const HeartHandshakeIcon: (props: IconProps) => JSX.Element;
/** Angry */
export declare const AngryIcon: (props: IconProps) => JSX.Element;
/** Annoyed */
export declare const AnnoyedIcon: (props: IconProps) => JSX.Element;
/** Contact round */
export declare const ContactRoundIcon: (props: IconProps) => JSX.Element;
/** Badge minus */
export declare const BadgeMinusIcon: (props: IconProps) => JSX.Element;
/** Ticket minus */
export declare const TicketMinusIcon: (props: IconProps) => JSX.Element;
/** Tickets plane */
export declare const TicketsPlaneIcon: (props: IconProps) => JSX.Element;
/** Hand helping */
export declare const HandHelpingIcon: (props: IconProps) => JSX.Element;
/** Sticker */
export declare const StickerIcon: (props: IconProps) => JSX.Element;
/** Ethernet port */
export declare const EthernetPortIcon: (props: IconProps) => JSX.Element;
/** Hdmi port */
export declare const HdmiPortIcon: (props: IconProps) => JSX.Element;
/** Microchip */
export declare const MicrochipIcon: (props: IconProps) => JSX.Element;
/** Circuit board */
export declare const CircuitBoardIcon: (props: IconProps) => JSX.Element;
/** Bluetooth searching */
export declare const BluetoothSearchingIcon: (props: IconProps) => JSX.Element;
/** Nfc */
export declare const NfcIcon: (props: IconProps) => JSX.Element;
/** Pc case */
export declare const PcCaseIcon: (props: IconProps) => JSX.Element;
/** Cctv */
export declare const CctvIcon: (props: IconProps) => JSX.Element;
/** Satellite */
export declare const SatelliteIcon: (props: IconProps) => JSX.Element;
/** Joystick */
export declare const JoystickIcon: (props: IconProps) => JSX.Element;
/** Printer check */
export declare const PrinterCheckIcon: (props: IconProps) => JSX.Element;
/** Monitor x */
export declare const MonitorXIcon: (props: IconProps) => JSX.Element;
/** Proportions */
export declare const ProportionsIcon: (props: IconProps) => JSX.Element;
/** Ratio */
export declare const RatioIcon: (props: IconProps) => JSX.Element;
/** Scale 3d */
export declare const Scale3dIcon: (props: IconProps) => JSX.Element;
/** Move 3d */
export declare const Move3dIcon: (props: IconProps) => JSX.Element;
/** Rotate 3d */
export declare const Rotate3dIcon: (props: IconProps) => JSX.Element;
/** Axis 3d */
export declare const Axis3dIcon: (props: IconProps) => JSX.Element;
/** Squircle */
export declare const SquircleIcon: (props: IconProps) => JSX.Element;
/** Ampersand */
export declare const AmpersandIcon: (props: IconProps) => JSX.Element;
/** Pi */
export declare const PiIcon: (props: IconProps) => JSX.Element;
/** Slash */
export declare const SlashIcon: (props: IconProps) => JSX.Element;
/** Scan */
export declare const ScanIcon: (props: IconProps) => JSX.Element;
/** Rectangle ellipsis */
export declare const RectangleEllipsisIcon: (props: IconProps) => JSX.Element;
/** Circle gauge */
export declare const CircleGaugeIcon: (props: IconProps) => JSX.Element;
/** Circle fading plus */
export declare const CircleFadingPlusIcon: (props: IconProps) => JSX.Element;
/** Gallery vertical */
export declare const GalleryVerticalIcon: (props: IconProps) => JSX.Element;
/** Image minus */
export declare const ImageMinusIcon: (props: IconProps) => JSX.Element;
/** Notepad text */
export declare const NotepadTextIcon: (props: IconProps) => JSX.Element;
/** Notebook tabs */
export declare const NotebookTabsIcon: (props: IconProps) => JSX.Element;
/** Map plus */
export declare const MapPlusIcon: (props: IconProps) => JSX.Element;
/** Map pin minus */
export declare const MapPinMinusIcon: (props: IconProps) => JSX.Element;
/** Navigation off */
export declare const NavigationOffIcon: (props: IconProps) => JSX.Element;
/** Cloud sun rain */
export declare const CloudSunRainIcon: (props: IconProps) => JSX.Element;
/** Eclipse */
export declare const EclipseIcon: (props: IconProps) => JSX.Element;
/** Orbit */
export declare const OrbitIcon: (props: IconProps) => JSX.Element;
/** Dna */
export declare const DnaIcon: (props: IconProps) => JSX.Element;
/** Binoculars */
export declare const BinocularsIcon: (props: IconProps) => JSX.Element;
/** School */
export declare const SchoolIcon: (props: IconProps) => JSX.Element;
/** Skull */
export declare const SkullIcon: (props: IconProps) => JSX.Element;
/** Arrow down up */
export declare const ArrowDownUpIcon: (props: IconProps) => JSX.Element;
/** Arrow right left */
export declare const ArrowRightLeftIcon: (props: IconProps) => JSX.Element;
/** Arrow down narrow wide */
export declare const ArrowDownNarrowWideIcon: (props: IconProps) => JSX.Element;
/** Arrow up wide narrow */
export declare const ArrowUpWideNarrowIcon: (props: IconProps) => JSX.Element;
/** Arrow down to dot */
export declare const ArrowDownToDotIcon: (props: IconProps) => JSX.Element;
/** Arrow up from dot */
export declare const ArrowUpFromDotIcon: (props: IconProps) => JSX.Element;
/** Move diagonal */
export declare const MoveDiagonalIcon: (props: IconProps) => JSX.Element;
/** Move diagonal 2 */
export declare const MoveDiagonal2Icon: (props: IconProps) => JSX.Element;
/** Iteration cw */
export declare const IterationCwIcon: (props: IconProps) => JSX.Element;
/** Iteration ccw */
export declare const IterationCcwIcon: (props: IconProps) => JSX.Element;
/** Settings 2 */
export declare const Settings2Icon: (props: IconProps) => JSX.Element;
/** Columns 4 */
export declare const Columns4Icon: (props: IconProps) => JSX.Element;
/** Rows 4 */
export declare const Rows4Icon: (props: IconProps) => JSX.Element;
/** Grid 2x2 check */
export declare const Grid2x2CheckIcon: (props: IconProps) => JSX.Element;
/** Grid 2x2 plus */
export declare const Grid2x2PlusIcon: (props: IconProps) => JSX.Element;
/** Grid 2x2 x */
export declare const Grid2x2XIcon: (props: IconProps) => JSX.Element;
/** Panels left bottom */
export declare const PanelsLeftBottomIcon: (props: IconProps) => JSX.Element;
/** Panels right bottom */
export declare const PanelsRightBottomIcon: (props: IconProps) => JSX.Element;
/** Panel left dashed */
export declare const PanelLeftDashedIcon: (props: IconProps) => JSX.Element;
/** Panel right dashed */
export declare const PanelRightDashedIcon: (props: IconProps) => JSX.Element;
/** Message circle reply */
export declare const MessageCircleReplyIcon: (props: IconProps) => JSX.Element;
/** Message circle warning */
export declare const MessageCircleWarningIcon: (props: IconProps) => JSX.Element;
/** Message circle dashed */
export declare const MessageCircleDashedIcon: (props: IconProps) => JSX.Element;
/** Message square dashed */
export declare const MessageSquareDashedIcon: (props: IconProps) => JSX.Element;
/** Calendar arrow up */
export declare const CalendarArrowUpIcon: (props: IconProps) => JSX.Element;
/** Calendar arrow down */
export declare const CalendarArrowDownIcon: (props: IconProps) => JSX.Element;
/** Calendar heart */
export declare const CalendarHeartIcon: (props: IconProps) => JSX.Element;
/** Calendar 1 */
export declare const Calendar1Icon: (props: IconProps) => JSX.Element;
/** Book text */
export declare const BookTextIcon: (props: IconProps) => JSX.Element;
/** Book check */
export declare const BookCheckIcon: (props: IconProps) => JSX.Element;
/** Book plus */
export declare const BookPlusIcon: (props: IconProps) => JSX.Element;
/** Book lock */
export declare const BookLockIcon: (props: IconProps) => JSX.Element;
/** Book user */
export declare const BookUserIcon: (props: IconProps) => JSX.Element;
/** Folder closed */
export declare const FolderClosedIcon: (props: IconProps) => JSX.Element;
/** Folder root */
export declare const FolderRootIcon: (props: IconProps) => JSX.Element;
/** Folder dot */
export declare const FolderDotIcon: (props: IconProps) => JSX.Element;
/** Receipt text */
export declare const ReceiptTextIcon: (props: IconProps) => JSX.Element;
/** Pencil line */
export declare const PencilLineIcon: (props: IconProps) => JSX.Element;
/** File pen line */
export declare const FilePenLineIcon: (props: IconProps) => JSX.Element;
/** Clipboard pen line */
export declare const ClipboardPenLineIcon: (props: IconProps) => JSX.Element;
/** Chart no axes column */
export declare const ChartNoAxesColumnIcon: (props: IconProps) => JSX.Element;
/** Chart no axes column increasing */
export declare const ChartNoAxesColumnIncreasingIcon: (props: IconProps) => JSX.Element;
/** Chart no axes column decreasing */
export declare const ChartNoAxesColumnDecreasingIcon: (props: IconProps) => JSX.Element;
/** Chart no axes gantt */
export declare const ChartNoAxesGanttIcon: (props: IconProps) => JSX.Element;
/** Chart network */
export declare const ChartNetworkIcon: (props: IconProps) => JSX.Element;
/** Git pull request arrow */
export declare const GitPullRequestArrowIcon: (props: IconProps) => JSX.Element;
/** Square dashed bottom code */
export declare const SquareDashedBottomCodeIcon: (props: IconProps) => JSX.Element;
/** Square dashed kanban */
export declare const SquareDashedKanbanIcon: (props: IconProps) => JSX.Element;
/** Square stack */
export declare const SquareStackIcon: (props: IconProps) => JSX.Element;
/** Layers 2 */
export declare const Layers2Icon: (props: IconProps) => JSX.Element;
/** Laptop minimal */
export declare const LaptopMinimalIcon: (props: IconProps) => JSX.Element;
/** Laptop minimal check */
export declare const LaptopMinimalCheckIcon: (props: IconProps) => JSX.Element;
/** Tv minimal */
export declare const TvMinimalIcon: (props: IconProps) => JSX.Element;
/** Tv minimal play */
export declare const TvMinimalPlayIcon: (props: IconProps) => JSX.Element;
/** Monitor dot */
export declare const MonitorDotIcon: (props: IconProps) => JSX.Element;
/** Monitor down */
export declare const MonitorDownIcon: (props: IconProps) => JSX.Element;
/** Monitor up */
export declare const MonitorUpIcon: (props: IconProps) => JSX.Element;
/** Monitor speaker */
export declare const MonitorSpeakerIcon: (props: IconProps) => JSX.Element;
/** Cassette tape */
export declare const CassetteTapeIcon: (props: IconProps) => JSX.Element;
/** Disc 3 */
export declare const Disc3Icon: (props: IconProps) => JSX.Element;
/** Gallery horizontal end */
export declare const GalleryHorizontalEndIcon: (props: IconProps) => JSX.Element;
/** Image upscale */
export declare const ImageUpscaleIcon: (props: IconProps) => JSX.Element;
/** Lasso select */
export declare const LassoSelectIcon: (props: IconProps) => JSX.Element;
/** Stretch horizontal */
export declare const StretchHorizontalIcon: (props: IconProps) => JSX.Element;
/** Stretch vertical */
export declare const StretchVerticalIcon: (props: IconProps) => JSX.Element;
/** Between horizontal start */
export declare const BetweenHorizontalStartIcon: (props: IconProps) => JSX.Element;
/** Between vertical start */
export declare const BetweenVerticalStartIcon: (props: IconProps) => JSX.Element;
/** Scan heart */
export declare const ScanHeartIcon: (props: IconProps) => JSX.Element;
/** Touchpad */
export declare const TouchpadIcon: (props: IconProps) => JSX.Element;
/** Mouse pointer ban */
export declare const MousePointerBanIcon: (props: IconProps) => JSX.Element;
/** Box */
export declare const BoxIcon: (props: IconProps) => JSX.Element;
/** Cylinder */
export declare const CylinderIcon: (props: IconProps) => JSX.Element;
/** Cone */
export declare const ConeIcon: (props: IconProps) => JSX.Element;
/** Pyramid */
export declare const PyramidIcon: (props: IconProps) => JSX.Element;
/** Cuboid */
export declare const CuboidIcon: (props: IconProps) => JSX.Element;
/** Square percent */
export declare const SquarePercentIcon: (props: IconProps) => JSX.Element;
/** Square divide */
export declare const SquareDivideIcon: (props: IconProps) => JSX.Element;
/** Square equal */
export declare const SquareEqualIcon: (props: IconProps) => JSX.Element;
/** Square asterisk */
export declare const SquareAsteriskIcon: (props: IconProps) => JSX.Element;
/** Circle fading arrow up */
export declare const CircleFadingArrowUpIcon: (props: IconProps) => JSX.Element;
/** University */
export declare const UniversityIcon: (props: IconProps) => JSX.Element;
/** Hotel */
export declare const HotelIcon: (props: IconProps) => JSX.Element;
/** Castle */
export declare const CastleIcon: (props: IconProps) => JSX.Element;
/** Church */
export declare const ChurchIcon: (props: IconProps) => JSX.Element;
/** Car front */
export declare const CarFrontIcon: (props: IconProps) => JSX.Element;
/** Bus front */
export declare const BusFrontIcon: (props: IconProps) => JSX.Element;
/** Train track */
export declare const TrainTrackIcon: (props: IconProps) => JSX.Element;
/** Trees */
export declare const TreesIcon: (props: IconProps) => JSX.Element;
/** Cloud hail */
export declare const CloudHailIcon: (props: IconProps) => JSX.Element;
/** Sun medium */
export declare const SunMediumIcon: (props: IconProps) => JSX.Element;
/** Earth lock */
export declare const EarthLockIcon: (props: IconProps) => JSX.Element;
/** Wallet minimal */
export declare const WalletMinimalIcon: (props: IconProps) => JSX.Element;
/** Briefcase business */
export declare const BriefcaseBusinessIcon: (props: IconProps) => JSX.Element;
/** Flashlight */
export declare const FlashlightIcon: (props: IconProps) => JSX.Element;
/** Fire extinguisher */
export declare const FireExtinguisherIcon: (props: IconProps) => JSX.Element;
/** Hard hat */
export declare const HardHatIcon: (props: IconProps) => JSX.Element;
/** Chef hat */
export declare const ChefHatIcon: (props: IconProps) => JSX.Element;
/** Guitar */
export declare const GuitarIcon: (props: IconProps) => JSX.Element;
/** Test tube diagonal */
export declare const TestTubeDiagonalIcon: (props: IconProps) => JSX.Element;
/** Washing machine */
export declare const WashingMachineIcon: (props: IconProps) => JSX.Element;
/** Cloud lock */
export declare const CloudLockIcon: (props: IconProps) => JSX.Element;
/** Cloud check */
export declare const CloudCheckIcon: (props: IconProps) => JSX.Element;
/** Cloud plus */
export declare const CloudPlusIcon: (props: IconProps) => JSX.Element;
/** Cloud x */
export declare const CloudXIcon: (props: IconProps) => JSX.Element;
/** Cloud clock */
export declare const CloudClockIcon: (props: IconProps) => JSX.Element;
/** Cloud key */
export declare const CloudKeyIcon: (props: IconProps) => JSX.Element;
/** Mail lock */
export declare const MailLockIcon: (props: IconProps) => JSX.Element;
/** Mail dot */
export declare const MailDotIcon: (props: IconProps) => JSX.Element;
/** Mail clock */
export declare const MailClockIcon: (props: IconProps) => JSX.Element;
/** Mail off */
export declare const MailOffIcon: (props: IconProps) => JSX.Element;
/** Mail heart */
export declare const MailHeartIcon: (props: IconProps) => JSX.Element;
/** Inbox check */
export declare const InboxCheckIcon: (props: IconProps) => JSX.Element;
/** Inbox plus */
export declare const InboxPlusIcon: (props: IconProps) => JSX.Element;
/** Inbox dot */
export declare const InboxDotIcon: (props: IconProps) => JSX.Element;
/** Inbox lock */
export declare const InboxLockIcon: (props: IconProps) => JSX.Element;
/** Inbox x */
export declare const InboxXIcon: (props: IconProps) => JSX.Element;
/** User lock */
export declare const UserLockIcon: (props: IconProps) => JSX.Element;
/** User clock */
export declare const UserClockIcon: (props: IconProps) => JSX.Element;
/** User alert */
export declare const UserAlertIcon: (props: IconProps) => JSX.Element;
/** User dot */
export declare const UserDotIcon: (props: IconProps) => JSX.Element;
/** User off */
export declare const UserOffIcon: (props: IconProps) => JSX.Element;
/** User heart */
export declare const UserHeartIcon: (props: IconProps) => JSX.Element;
/** Users plus */
export declare const UsersPlusIcon: (props: IconProps) => JSX.Element;
/** Users minus */
export declare const UsersMinusIcon: (props: IconProps) => JSX.Element;
/** Users check */
export declare const UsersCheckIcon: (props: IconProps) => JSX.Element;
/** Users x */
export declare const UsersXIcon: (props: IconProps) => JSX.Element;
/** Users lock */
export declare const UsersLockIcon: (props: IconProps) => JSX.Element;
/** Database lock */
export declare const DatabaseLockIcon: (props: IconProps) => JSX.Element;
/** Database check */
export declare const DatabaseCheckIcon: (props: IconProps) => JSX.Element;
/** Database plus */
export declare const DatabasePlusIcon: (props: IconProps) => JSX.Element;
/** Database minus */
export declare const DatabaseMinusIcon: (props: IconProps) => JSX.Element;
/** Database x */
export declare const DatabaseXIcon: (props: IconProps) => JSX.Element;
/** Database alert */
export declare const DatabaseAlertIcon: (props: IconProps) => JSX.Element;
/** Database off */
export declare const DatabaseOffIcon: (props: IconProps) => JSX.Element;
/** Database cog */
export declare const DatabaseCogIcon: (props: IconProps) => JSX.Element;
/** Server lock */
export declare const ServerLockIcon: (props: IconProps) => JSX.Element;
/** Server check */
export declare const ServerCheckIcon: (props: IconProps) => JSX.Element;
/** Server plus */
export declare const ServerPlusIcon: (props: IconProps) => JSX.Element;
/** Server x */
export declare const ServerXIcon: (props: IconProps) => JSX.Element;
/** Server alert */
export declare const ServerAlertIcon: (props: IconProps) => JSX.Element;
/** Shield lock */
export declare const ShieldLockIcon: (props: IconProps) => JSX.Element;
/** Shield clock */
export declare const ShieldClockIcon: (props: IconProps) => JSX.Element;
/** Shield dot */
export declare const ShieldDotIcon: (props: IconProps) => JSX.Element;
/** Shield key */
export declare const ShieldKeyIcon: (props: IconProps) => JSX.Element;
/** Key plus */
export declare const KeyPlusIcon: (props: IconProps) => JSX.Element;
/** Key x */
export declare const KeyXIcon: (props: IconProps) => JSX.Element;
/** Key check */
export declare const KeyCheckIcon: (props: IconProps) => JSX.Element;
/** Key off */
export declare const KeyOffIcon: (props: IconProps) => JSX.Element;
/** Globe check */
export declare const GlobeCheckIcon: (props: IconProps) => JSX.Element;
/** Globe alert */
export declare const GlobeAlertIcon: (props: IconProps) => JSX.Element;
/** Folder alert */
export declare const FolderAlertIcon: (props: IconProps) => JSX.Element;
/** Folder off */
export declare const FolderOffIcon: (props: IconProps) => JSX.Element;
/** Folder open dot */
export declare const FolderOpenDotIcon: (props: IconProps) => JSX.Element;
/** File dot */
export declare const FileDotIcon: (props: IconProps) => JSX.Element;
/** File off */
export declare const FileOffIcon: (props: IconProps) => JSX.Element;
/** File badge */
export declare const FileBadgeIcon: (props: IconProps) => JSX.Element;
/** Book minus */
export declare const BookMinusIcon: (props: IconProps) => JSX.Element;
/** Book x */
export declare const BookXIcon: (props: IconProps) => JSX.Element;
/** Book key */
export declare const BookKeyIcon: (props: IconProps) => JSX.Element;
/** Book heart */
export declare const BookHeartIcon: (props: IconProps) => JSX.Element;
/** Book dashed */
export declare const BookDashedIcon: (props: IconProps) => JSX.Element;
/** Bell check */
export declare const BellCheckIcon: (props: IconProps) => JSX.Element;
/** Bell x */
export declare const BellXIcon: (props: IconProps) => JSX.Element;
/** Bell alert */
export declare const BellAlertIcon: (props: IconProps) => JSX.Element;
/** Bell lock */
export declare const BellLockIcon: (props: IconProps) => JSX.Element;
/** Calendar lock */
export declare const CalendarLockIcon: (props: IconProps) => JSX.Element;
/** Calendar alert */
export declare const CalendarAlertIcon: (props: IconProps) => JSX.Element;
/** Calendar dot */
export declare const CalendarDotIcon: (props: IconProps) => JSX.Element;
/** Alarm clock check */
export declare const AlarmClockCheckIcon: (props: IconProps) => JSX.Element;
/** Alarm clock plus */
export declare const AlarmClockPlusIcon: (props: IconProps) => JSX.Element;
/** Alarm clock minus */
export declare const AlarmClockMinusIcon: (props: IconProps) => JSX.Element;
/** Clock arrow up */
export declare const ClockArrowUpIcon: (props: IconProps) => JSX.Element;
/** Clock arrow down */
export declare const ClockArrowDownIcon: (props: IconProps) => JSX.Element;
/** Credit card lock */
export declare const CreditCardLockIcon: (props: IconProps) => JSX.Element;
/** Credit card check */
export declare const CreditCardCheckIcon: (props: IconProps) => JSX.Element;
/** Credit card plus */
export declare const CreditCardPlusIcon: (props: IconProps) => JSX.Element;
/** Credit card x */
export declare const CreditCardXIcon: (props: IconProps) => JSX.Element;
/** Credit card alert */
export declare const CreditCardAlertIcon: (props: IconProps) => JSX.Element;
/** Credit card off */
export declare const CreditCardOffIcon: (props: IconProps) => JSX.Element;
/** Wallet lock */
export declare const WalletLockIcon: (props: IconProps) => JSX.Element;
/** Wallet plus */
export declare const WalletPlusIcon: (props: IconProps) => JSX.Element;
/** Wallet check */
export declare const WalletCheckIcon: (props: IconProps) => JSX.Element;
/** Wallet x */
export declare const WalletXIcon: (props: IconProps) => JSX.Element;
/** Shopping cart plus */
export declare const ShoppingCartPlusIcon: (props: IconProps) => JSX.Element;
/** Shopping cart check */
export declare const ShoppingCartCheckIcon: (props: IconProps) => JSX.Element;
/** Shopping cart x */
export declare const ShoppingCartXIcon: (props: IconProps) => JSX.Element;
/** Package lock */
export declare const PackageLockIcon: (props: IconProps) => JSX.Element;
/** Package alert */
export declare const PackageAlertIcon: (props: IconProps) => JSX.Element;
/** Message circle lock */
export declare const MessageCircleLockIcon: (props: IconProps) => JSX.Element;
/** Message circle dot */
export declare const MessageCircleDotIcon: (props: IconProps) => JSX.Element;
/** Message circle check */
export declare const MessageCircleCheckIcon: (props: IconProps) => JSX.Element;
/** Message square check */
export declare const MessageSquareCheckIcon: (props: IconProps) => JSX.Element;
/** Monitor pause */
export declare const MonitorPauseIcon: (props: IconProps) => JSX.Element;
/** Monitor stop */
export declare const MonitorStopIcon: (props: IconProps) => JSX.Element;
/** Bookmark lock */
export declare const BookmarkLockIcon: (props: IconProps) => JSX.Element;
/** Bookmark dot */
export declare const BookmarkDotIcon: (props: IconProps) => JSX.Element;
/** Bookmark off */
export declare const BookmarkOffIcon: (props: IconProps) => JSX.Element;
/** Archive check */
export declare const ArchiveCheckIcon: (props: IconProps) => JSX.Element;
/** Link lock */
export declare const LinkLockIcon: (props: IconProps) => JSX.Element;
/** Link check */
export declare const LinkCheckIcon: (props: IconProps) => JSX.Element;

import ServiceItem from "./serviceItem";
import { MdComputer } from "react-icons/md";
import { AiOutlineFieldBinary } from "react-icons/ai";
import { RiOilLine } from "react-icons/ri";
import { PiEngine } from "react-icons/pi";
import { MdCarRepair } from "react-icons/md";
import { TbTemperatureCelsius } from "react-icons/tb";
import styles from "./services.module.css";

const Services = () => {
  const services = [
    {
      icon: <MdComputer />,
      title: "Компьютерная диагностика",
      text: "Профессиональная компьютерная диагностика BMW и MINI. Точные оригинальные сканеры позволяют определить сбои всех электронных систем — от двигателя и коробки до подвески и электроники салона. Диагностика помогает быстро выявить причину неисправности и определить оптимальный план ремонта.",
    },
    {
      icon: (
        <div>
          <AiOutlineFieldBinary />
          <AiOutlineFieldBinary />
        </div>
      ),
      title: "Программирование авто",
      text: "Программирование и кодирование BMW/MINI с использованием фирменного ПО. Выполняем обновление модулей, адаптацию новых блоков, кодирование функций и восстановление работы электроники. Гарантируем корректную работу всех систем после прошивки.",
    },
    {
      icon: <RiOilLine />,
      title: "Плановое обслуживание",
      text: "Плановое обслуживание BMW и MINI по заводским регламентам. Замена масла и фильтров, диагностика тормозной системы, проверка подвески и всех ключевых узлов. Правильное ТО продлевает ресурс двигателя и снижает риск дорогостоящего ремонта.",
    },
    {
      icon: <PiEngine />,
      title: "Ремонт двигателя",
      text: "Капитальный и текущий ремонт двигателей BMW/MINI: диагностика, ремонт ГБЦ, устранение течей, замена цепей ГРМ, турбин и навесного оборудования. Работаем с моторами всех поколений — от атмосферных до современных турбированных B-серий.",
    },
    {
      icon: <MdCarRepair />,
      title: "Ремонт подвески",
      text: "Ремонт подвески BMW и MINI с гарантией. Полная диагностика стоек, рычагов, сайлентблоков, амортизаторов и рулевых элементов. Используем проверенные запчасти, восстанавливаем заводскую управляемость и комфорт автомобиля.",
    },
    {
      icon: <TbTemperatureCelsius />,
      title: "Ремонт сис-мы охлаждения",
      text: "Ремонт системы охлаждения BMW/MINI: радиаторы, помпы, термостаты, расширительные бачки, патрубки и электронные модули управления. Устраняем перегрев, выполняем полную диагностику и восстановление нормальной температуры работы двигателя.",
    },
  ];

  return (
    <section id="services" className={styles.services}>
      <h2>Предоставляемые услуги</h2>
      <div className={styles.list}>
        {services.map((el) => (
          <ServiceItem key={el.title} icon={el.icon} title={el.title} text={el.text} />
        ))}
      </div>
    </section>
  );
};

export default Services;

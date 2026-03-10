import "./Features.css"

import { FaRocket } from "react-icons/fa"
import { FaShieldAlt } from "react-icons/fa"
import { FaChartLine } from "react-icons/fa"

function Features(){

const featuresData = [

{
icon:<FaRocket />,
title:"Fast Performance",
description:"Lightning fast infrastructure designed for modern SaaS products."
},

{
icon:<FaShieldAlt />,
title:"Secure Platform",
description:"Enterprise level security protecting your user data."
},

{
icon:<FaChartLine />,
title:"Scalable Growth",
description:"Grow your startup without worrying about infrastructure."
}

]

return(

<section className="features">

<h2 className="features-title">Powerful Features</h2>

<div className="features-container">

{featuresData.map((feature,index)=>(

<div key={index} className="feature-card">

<div className="feature-icon">
{feature.icon}
</div>

<h3>{feature.title}</h3>

<p>{feature.description}</p>

</div>

))}

</div>

</section>

)

}

export default Features